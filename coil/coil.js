// Adapted from JH-ustc/helmholtz-coil-spacing. See ../licenses/Coil-Demo-MIT.txt.
(()=>{
    'use strict';
    const en=document.documentElement.lang==='en';
    const box = document.getElementById('helm-window');
    const el=k=>box.querySelector('#wh-'+k);
    const plot=el('plot'), aIn=el('a'), hIn=el('h'), dIn=el('d');
    const cq=Array.from({length:20},(_,i)=>Math.cos(Math.PI*(i+.5)/20));
    const glx=[.0198550717512319,.101666761293187,.237233795041836,.408282678752175,.591717321247825,.762766204958164,.898333238706813,.980144928248768];
    const glw=[.0506142681451881,.111190517226687,.156853322938944,.181341891689181,.181341891689181,.156853322938944,.111190517226687,.0506142681451881];
    // 坐标与间距已除以线圈半径 R，场以中心处线圈场为单位。
    function delta(z,r,s){
      const zp=z+s/2,zm=z-s/2,n=(1+s*s/4)**1.5/(2*cq.length);
      let u=0,v=0;
      for(const c of cq){
        const l=1+r*r-2*r*c,p=l+zp*zp,m=l+zm*zm;
        const ip=1/(p*Math.sqrt(p)),im=1/(m*Math.sqrt(m));
        u+=(1-r*c)*(ip+im);
        v+=c*(zp*ip+zm*im);
      }
      return [n*u-1,n*v];
    }
    // 以半径的平方为径向积分变量，使权重对应体积平均。
    function mean(a,h,s,onlyZ){
      let sum=0;
      for(let i=0;i<8;i++)for(let j=0;j<8;j++){
        const [u,v]=delta(h*glx[i],a*Math.sqrt(glx[j]),s);
        sum+=glw[i]*glw[j]*(u*u+(onlyZ?0:v*v));
      }
      return sum;
    }
    function best(a,h,onlyZ){
      let L=.9,H=1.1;
      const r=(Math.sqrt(5)-1)/2,f=s=>mean(a,h,s,onlyZ);
      let p=H-r*(H-L),q=L+r*(H-L),P=f(p),Q=f(q);
      for(let i=0;i<34;i++){
        if(P<Q) {H=q;q=p;Q=P;p=H-r*(H-L);P=f(p)}
        else {L=p;p=q;P=Q;q=L+r*(H-L);Q=f(q)}
      }
      return +((L+H)/2).toFixed(5);
    }
    let a=.2,h=.23,d=1,full=1,ax=1;
    function draw(){
      const W=Math.round(plot.parentElement.getBoundingClientRect().width);
      if(W<100)return;
      const sc=Math.min((W-54)/1.2,348),X=W/2,Y=30+.40*sc,H=Y*2+8;
      plot.setAttribute('viewBox','0 0 '+W+' '+H);
      plot.setAttribute('height',String(H));
      const left=X-d*sc/2,right=X+d*sc/2,top=Y-a*sc,bot=Y+a*sc;
      const line=(x,y,u,v,cl='edge',opts='')=>'<line class="'+cl+'" x1="'+x+'" y1="'+y+'" x2="'+u+'" y2="'+v+'" '+opts+'/>';
      const text=(x,y,t,cl='')=>'<text x="'+x+'" y="'+y+'" class="'+cl+'" text-anchor="middle">'+t+'</text>';
      const plane=en?'Coil plane':'线圈面';
      let out=text(X,14,en?'Radial':'径向')+text(right+16,Y+4,'z')+text(left,H-5,plane)+text(right,H-5,plane);
      out+=line(left,20,left,H-23,'edge','stroke-dasharray="4 4"')+line(right,20,right,H-23,'edge','stroke-dasharray="4 4"');
      out+=line(left-8,Y,right+8,Y,'edge','opacity=".34"')+line(X,20,X,H-24,'edge','opacity=".34"');
      if(a&&h) out+='<rect class="sample" x="'+(X-h*sc)+'" y="'+top+'" width="'+2*h*sc+'" height="'+2*a*sc+'"/>';
      else out+=line(X-h*sc,bot,X+h*sc,top,'rod');
      const marks=[];
      const nz=h?Math.max(1,Math.round(h*sc/20)):0,nr=a?Math.max(1,Math.round(a*sc/20)):0;
      const grid=(n,i)=>n?i/n:0;
      let mag=0;
      for(let i=-nz;i<=nz;i++)for(let j=-nr;j<=nr;j++){
        if(!i&&!j) continue;
        const z=h*grid(nz,i),r=a*grid(nr,j);
        const [u,v]=delta(z,r,d);
        const norm=Math.hypot(u,v);
        mag=Math.max(mag,norm);
        marks.push([X+z*sc,Y-r*sc,u,-v,norm]);
      }
      const len=Math.min(18,h&&h*sc>11?h*sc/nz*.87:18,a&&a*sc>11?a*sc/nr*.87:18);
      for(const [x,y,u,v,m] of marks){
        if(m===0||m<mag*1e-6)continue;
        const l=len*Math.sqrt(m/mag),b=l*.5,k=Math.min(3.8,b*.77);
        const rot=180/Math.PI*Math.atan2(v,u);
        out+='<path class="arr" transform="translate('+x+' '+y+') rotate('+rot+')" d="M '+(-b)+' 0 H '+b+' M '+(b-k)+' '+(-k*.65)+' L '+b+' 0 '+(b-k)+' '+(k*.65)+'"/>';
      }
      out+='<circle cx="'+X+'" cy="'+Y+'" r="2.3" class="em"/>';
      plot.innerHTML=out;
      plot.setAttribute('aria-label',en
        ? 'The z-axis is horizontal. The coil planes are '+d.toFixed(5)+' coil radii apart. Arrows point in the direction of the residual field. Their lengths scale with the square root of the field magnitude.'
        : '轴向 z 水平，线圈平面的间距为 '+d.toFixed(5)+' 倍线圈半径。样品内箭头表示剩余场方向，长度按剩余场大小的平方根缩放。');
    }
    function update(reopt){
      a=+aIn.value;h=+hIn.value;d=+dIn.value;
      if(a===0&&h===0){hIn.value='0.01';h=.01}
      if(reopt){
        full=best(a,h,false);ax=a&&h?best(a,h,true):full;
        el('full').querySelector('.mode').textContent=a&&h
          ? (en?'Full-field optimum':'全场最优') : (en?'Optimum':'最优');
        el('full').querySelector('.value').textContent=full.toFixed(5);
        el('ax').querySelector('.value').textContent=ax.toFixed(5);
        el('ax').hidden=!a||!h;
      }
      for(const [key,val] of [['one',1],['full',full],['ax',ax]])el(key).setAttribute('aria-pressed',String(d===val));
      for(const [key,match] of [['stick',!a],['disk',!h],['solid',a*h>0]])el(key).setAttribute('aria-pressed',String(match));
      el('ra').textContent=a.toFixed(2);el('rh').textContent=h.toFixed(2);el('rd').textContent=d.toFixed(5);
      const rms=Math.sqrt(mean(a,h,d,false)),orig=Math.sqrt(mean(a,h,1,false));
      const change=100*(rms/orig-1);
      el('rms').textContent=(rms*1e6).toLocaleString(en?'en-US':'zh-CN',{maximumFractionDigits:rms<.00001?4:1})+' ppm';
      el('change').textContent=(change>0.005?'+':'')+(Math.abs(change)<.005?0:change).toFixed(2)+'%';
      const switcher=document.getElementById('language');
      const suffix=(a===0&&h===.30&&d===1)?'':'?'+new URLSearchParams({a,h,d});
      switcher.setAttribute('href',(en?'index.html':'en.html')+suffix);
      draw();
    }
    function preset(x,y){
      aIn.value=x;hIn.value=y;dIn.value=1;update(true);
    }
    el('stick').onclick=()=>preset(0,.30);
    el('disk').onclick=()=>preset(.30,0);
    el('solid').onclick=()=>preset(.20,.23);
    for(const k of ['one','full','ax'])el(k).onclick=()=>{
      dIn.value=k==='one'?1:k==='full'?full:ax;update(false)
    };
    for(const c of [aIn,hIn,dIn]){
      c.oninput=()=>{
        if(+aIn.value===0&&+hIn.value===0)c.value=.01;
        update(c!==dIn)
      };
    }
    // Preserve the selected sample and spacing when switching languages.
    const query=new URLSearchParams(location.search);
    if([aIn,hIn,dIn].every(input=>{
      const key=input.id.slice(-1);
      const n=Number(query.get(key));
      return query.has(key)&&Number.isFinite(n)&&n>=+input.min&&n<=+input.max;
    })){
      aIn.value=query.get('a');hIn.value=query.get('h');dIn.value=query.get('d');
      update(true);
    } else {
      preset(0,.30);
    }
    new ResizeObserver(draw).observe(plot.parentElement);
  })();
