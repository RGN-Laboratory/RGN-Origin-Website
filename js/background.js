// Full-page shader background; each section has its own pattern and they cross-fade on scroll.
(() => {
  const cv = document.createElement("canvas");
  cv.id = "bg";
  cv.setAttribute("aria-hidden", "true");
  document.body.prepend(cv);
  const gl = cv.getContext("webgl");
  if (!gl) return cv.remove();
  const fs = `precision mediump float;uniform vec2 r,m;uniform float t,s;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
float ln(float v,float w){return 1.-smoothstep(0.,w,abs(fract(v)-.5));}
float stars(vec2 p){float c=0.;for(int i=0;i<3;i++){float z=fract(float(i)/3.+t*.06);vec2 q=p*mix(18.,2.,z)+vec2(float(i)*7.3);vec2 id=floor(q),f=fract(q)-.5;
 c+=step(.78,h(id))*(1.-smoothstep(0.,.09,length(f)))*z*(1.-z)*4.8;}return c;}
float pat(float k,vec2 p){
 if(k<.5)return stars(p)*.5;
 if(k<1.5){float v=n(p*2.+vec2(t*.08))+.5*n(p*4.-vec2(t*.05));return ln(v*7.,.07)*.9;}
 if(k<2.5){vec2 q=p*9.+vec2(0,t*.25);float g=max(ln(q.x+.5,.025),ln(q.y+.5,.025));vec2 id=floor(q);return g*.55+step(.9,h(id))*(.5+.5*sin(t*3.+h(id)*30.))*.5;}
 if(k<3.5){float c=0.;for(int i=0;i<7;i++){float f=float(i);float y=sin(p.x*3.+t*.6+f*.55)*.18+sin(p.x*7.-t*.4+f)*.05+(f-3.)*.07;c+=1.-smoothstep(0.,.006,abs(p.y-y));}return c*.72;}
 if(k<4.5){vec2 q=vec2(p.x*3.,p.y*26.);float id=floor(q.y);float x=fract(q.x*.6-t*(.15+h(vec2(id))*.4)+h(vec2(id,2.)));return pow(x,14.)*(1.-smoothstep(.02,.12,abs(fract(q.y)-.5)))*1.1;}
 if(k<5.5){float d=length(p),a=atan(p.y,p.x);return ln(d*9.-t*.3,.055)*(.5+.4*sin(a*4.+t*.5))+ln(a*3.8197+t*.1,.01)*.25;}
 return stars(p*.7)*1.15;}
void main(){vec2 p=(gl_FragCoord.xy-.5*r)/r.y;p+=m*.08;
 float a=floor(s),c=mix(pat(a,p),pat(a+1.,p),smoothstep(0.,1.,fract(s)));
 c+=.12*exp(-4.*length(p-m*vec2(r.x/r.y,1.)));
 float glow=sqrt(1.-exp(-c*.6));
 gl_FragColor = vec4(
    glow * 0.72,
    glow * 0.87,
    glow,
    1.0
);
}`;
  const pr = gl.createProgram();
  let shaderFailed = false;
  [
    [
      gl.VERTEX_SHADER,
      "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}",
    ],
    [gl.FRAGMENT_SHADER, fs],
  ].forEach(([type, src]) => {
    const o = gl.createShader(type);
    gl.shaderSource(o, src);
    gl.compileShader(o);
    if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) {
      console.error("Background shader compilation failed:", gl.getShaderInfoLog(o));
      shaderFailed = true;
      return;
    }
    gl.attachShader(pr, o);
  });
  if (shaderFailed) return cv.remove();
  gl.linkProgram(pr);
  if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) {
    console.error("Background shader link failed:", gl.getProgramInfoLog(pr));
    return cv.remove();
  }
  gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 3, -1, -1, 3]),
    gl.STATIC_DRAW,
  );
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const U = (k) => gl.getUniformLocation(pr, k),
    ur = U("r"),
    um = U("m"),
    ut = U("t"),
    us = U("s");
  const secs = [...document.querySelectorAll("main section")];
  let mx = 0,
    my = 0,
    s = 0;
  addEventListener("pointermove", (e) => {
    mx = e.clientX / innerWidth - 0.5;
    my = 0.5 - e.clientY / innerHeight;
  });
  let tops = [];
  const measure = () => (tops = secs.map((el) => el.getBoundingClientRect().top + scrollY));
  new ResizeObserver(measure).observe(document.body);
  measure();
  function target() {
    const mid = innerHeight / 2;
    let v = 0;
    tops.forEach((top, i) => {
      const d = (mid - top + scrollY) / (innerHeight * 0.5);
      if (i && d > 0) v = i - 1 + Math.min(d, 1);
    });
    return v;
  }
  function draw(ms = 0) {
    s += (target() - s) * 0.08;
    gl.uniform2f(um, mx, my);
    gl.uniform1f(ut, ms / 1000);
    gl.uniform1f(us, s);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  function size() {
    cv.width = innerWidth * 0.5;
    cv.height = innerHeight * 0.5;
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform2f(ur, cv.width, cv.height);
    draw();
  }
  addEventListener("resize", size);
  size();
  let scrolledAt = -1000;
  addEventListener("scroll", () => (scrolledAt = performance.now()), { passive: true });
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) {
    addEventListener(
      "scroll",
      () => {
        s = target();
        draw();
      },
      { passive: true },
    );
  } else
    (function loop(ms) {
      if (ms - (loop.last || 0) > 32 && performance.now() - scrolledAt > 150) { loop.last = ms; draw(ms); }
      requestAnimationFrame(loop);
    })(0);
})();
