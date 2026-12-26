// Индекс Чурюмова на двух вложенных кубах. Ось Y направлена от зрителя.
type Point = [number, number, number];

function corner(i:number, radius:number, small=false):Point {
  if(small)return [i&1?-radius:radius,i&2?radius:-radius,i&4?-radius:radius];
  const a = Boolean(i&4) === Boolean(i&8) ? radius : radius*.4;
  return [i&1?-a:a, i&2?a:-a, i&8?-a:a];
}
const plus=(i:number,j:number)=>((i&j).toString(2).split('1').length%2)===1;
const vector=(a:Point,b:Point):Point=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]];
const faces=[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]];
export function drawSocion(stage:HTMLElement) {
  const {t,types,signs,palette,hint,short}=JSON.parse(stage.dataset.socion!);
  const small=types.length===8;
  const indices = Array.from({length:types.length}, (_,i)=>i);
  const offset=(i:number):Point=>small?corner(i, .22222, true):corner(i,1.25);
  const outer=(i:number):Point=>small?vector(corner(i,.88889,true),[0,0,i&4?-.22222:.22222]):corner(i,7.335);
  const canvas=stage.querySelector('canvas')!;
  const ctx=canvas.getContext('2d')!;
  const choice=stage.querySelector('select')!;
  const output=stage.querySelector('output')!;
  const other=stage.closest('.socion')?.querySelector<HTMLAnchorElement>('a[hreflang]:not([aria-current])');
  const selected=location.hash.match(/^#row-(\d+)$/);
  if(selected && +selected[1]<types.length){
    choice.value=selected[1];
    stage.closest('details')!.open=true;
  }
  let yaw=.39,pitch=.24;
  function draw(){
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w || !h)return;
    const ratio=Math.min(devicePixelRatio,2);
    canvas.width=w*ratio;canvas.height=h*ratio;ctx.scale(ratio,ratio);
    const row=Number(choice.value),single=row>=0;
    const scale=Math.min(w-18,h-18)/(small?(single?1.19:4.75):(single?5.25:30.6));
    function project([x,y,z]:Point):Point {
      const u=Math.cos(yaw)*x+Math.sin(yaw)*y;
      const d=Math.sin(yaw)*x-Math.cos(yaw)*y;
      return [w/2+scale*u,h/2-scale*(Math.cos(pitch)*z-Math.sin(pitch)*d),d*Math.cos(pitch)+z*Math.sin(pitch)];
    }
    function frame(center:Point,r:number,stroke:string){
      ctx.strokeStyle=stroke;ctx.lineWidth=single?1.5:1;ctx.beginPath();
      const points=indices.map(j=>project(vector(center,small?(r>1?outer(j):offset(j)):corner(j,r))));
      for(const j of indices)for(const bit of (small?[1,2,4]:[1,2,4,12])){
        const k=j^bit;if(j>=k)continue;
        ctx.moveTo(points[j][0],points[j][1]);ctx.lineTo(points[k][0],points[k][1]);
      }
      ctx.stroke();
    }
    const queue:{depth:number,paint:()=>void}[]=[];
    const captions:{name:string,x:number,y:number,color:string}[]=[];
    if(!single)frame([0,0,0],7.335,'#8874b1');
    for(const i of single?[row]:indices){
      const center:Point=single?[0,0,0]:outer(i);
      frame(center,small?.22222:1.25,'#716287');
      const [cx,cy]=project(center);
      if(!single && (w>=500 || small))captions.push({name:short?.[i]??types[i],x:cx,y:cy,color:'#fff'});
      for(const j of indices){
        const p=vector(center,offset(j));
        const [x,y,z]=project(p);
        const active=!t || t.U.includes(j);
        const color=!t?(plus(i,j)?'#4285f4':'#ededf4'):'#'+palette[active?t.colors[i]:'N'][plus(i,j)?0:1];
        if(single)captions.push({name:signs[j]+(plus(i,j)?' +':' −'),x,y:y+(small?.155:.35)*scale,color:active?'#fff':'#d9d6e4'});
        queue.push({depth:z,paint(){
          const side=small?.11111:.25;
          const v=indices.slice(0,8).map(k=>project(vector(p,[k&1?side:-side,k&2?side:-side,k&4?side:-side])));
          const visible=faces.filter(f=>f.reduce((a,k)=>a+v[k][2],0)>4*z);
          visible.sort((a,b)=>v[a[0]][2]+v[a[2]][2]-v[b[0]][2]-v[b[2]][2]);
          visible.forEach((f,index)=>{
            ctx.beginPath();for(const k of f)ctx.lineTo(v[k][0],v[k][1]);ctx.closePath();
            ctx.fillStyle=color;ctx.fill();ctx.fillStyle='rgba(12,8,28,'+(.13*(visible.length-1-index))+')';ctx.fill();
          });
        }});
      }
    }
    queue.sort((a,b)=>a.depth-b.depth).forEach(q=>q.paint());
    ctx.font='600 '+(w<500?10:12)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
    const placed:number[][]=[];
    for(const {name,x,y,color} of captions){
      const width=ctx.measureText(name).width+8;
      const px=Math.max(width/2,Math.min(w-width/2,x)),py=Math.max(10,Math.min(h-10,y));
      const line=[0,20,-20,40,-40,60,-60].map(offset=>py+offset).find(pos=>
        pos>=9 && pos<=h-9 && placed.every(([a,b,d])=>Math.abs(a-px)>(width+d)/2 || Math.abs(b-pos)>18))??py;
      placed.push([px,line,width]);
      if(line!==py){
        ctx.strokeStyle='#b7a8d8';ctx.beginPath();ctx.moveTo(px,py);ctx.lineTo(px,line);ctx.stroke();
      }
      ctx.fillStyle='#100d20ef';ctx.fillRect(px-width/2,line-9,width,18);
      ctx.fillStyle=color;ctx.fillText(name,px,line);
    }
  }
  function update(){
    const i=Number(choice.value);
    if(other)other.hash=i<0?'':'row-'+i;
    output.textContent=i<0?hint:
      types[i]+'   ·   '+(t?.U??indices).map((j:number)=>signs[j]+(plus(i,j)?' +':' −')).join('   ·   ');
    draw();
  }
  choice.onchange=update;
  stage.querySelector('button')!.onclick=()=>{yaw=.39;pitch=.24;choice.value='-1';update()};
  let x=0,y=0;
  canvas.onpointerdown=e=>{
    if(!e.isPrimary)return;
    x=e.clientX;y=e.clientY;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove=e=>{
    if(!canvas.hasPointerCapture(e.pointerId))return;
    yaw-=(e.clientX-x)*.009;pitch+=(e.clientY-y)*.009;
    x=e.clientX;y=e.clientY;draw();
  };
  canvas.onkeydown=e=>{
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    yaw+=e.key==='ArrowLeft'?.12:e.key==='ArrowRight'?-.12:0;
    pitch+=e.key==='ArrowUp'?-.12:e.key==='ArrowDown'?.12:0;draw();
  };
  new ResizeObserver(draw).observe(canvas);update();
}
