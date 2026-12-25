/*
 * Live smoke for the homepage hero, drawn by the graphics card. It follows the
 * outline of Mickey in the armchair, curls and rises, and never repeats.
 *
 * Coordinates in the shader are design pixels of the photo at its desktop size:
 * x from the middle of the photo, y from its top. The canvas covers y -162 to
 * 700; `X` is how far it reaches to either side.
 */

const CANVAS_HEIGHT = 862;
/** Drawing size per design pixel; steps down on devices that cannot keep up. */
const QUALITY = [0.6, 0.45, 0.36];
const SLOW_FRAME = 40;

const VERTEX = `#version 300 es
in vec2 a;out vec2 p;uniform float X;void main(){p=vec2(a.x*X,269.-a.y*431.);gl_Position=vec4(a,0,1);}`;

const FRAGMENT = `#version 300 es
precision highp float;in vec2 p;out vec4 o;uniform float t;uniform float X;uniform sampler2D shape;
float h(vec2 i){vec3 q=fract(vec3(i.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
// Noise whose directions turn, so it changes in place; yz is the derivative.
vec3 n(vec2 x,float s){vec2 i=floor(x),f=x-i,u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);vec2 G[4];float v[4];
 for(int k=0;k<4;k++){vec2 e=vec2(k&1,k>>1);float r=h(i+e)*6.283+s*(.6+.8*h(i+e+7.));G[k]=vec2(cos(r),sin(r));v[k]=dot(G[k],f-e);}
 float w=v[0]-v[1]-v[2]+v[3];return vec3(v[0]+u.x*(v[1]-v[0])+u.y*(v[2]-v[0])+u.x*u.y*w,
 G[0]+u.x*(G[1]-G[0])+u.y*(G[2]-G[0])+u.x*u.y*(G[0]-G[1]-G[2]+G[3])+du*(u.yx*w+vec2(v[1],v[2])-v[0]));}
vec2 swirl(vec2 x){vec2 d=n(x*.62,t*.22).yz*.62*1.05+n(x*1.45+3.,t*.34).yz*1.45*.30+n(x*3.2+9.,t*.5).yz*3.2*.035;return vec2(d.y,-d.x);}
float cloud(vec2 x,int m){float s=0.,k=.5;for(int i=0;i<m;i++){s+=k*n(x,t*(.10+.05*float(i))).x;x=mat2(1.6,1.2,-1.2,1.6)*x+5.3;k*=.55;}return s;}
// The blurred outline of Mickey: tight, wide and widest.
vec3 E(vec2 q){return texture(shape,vec2((q.x+720.)/1440.,(q.y+162.)/862.)).rgb;}
float sat(float x){return clamp(x,0.,1.);}
void main(){
 float d=0.,l=0.;vec2 light=vec2(18.,190.);
 // Four layers rise behind him, against the wall: they stop at the horizon,
 // y 356. The fifth lies on the floor.
 for(int s=0;s<5;s++){
  bool ground=s==4;float z=float(s);vec2 stretch=ground?vec2(.40,1.2):vec2(.92+.1*z);
  vec2 q=p/150.*stretch+z*vec2(17.3,9.1),q0=q;
  for(int i=0;i<5;i++){q-=swirl(q)*.062;q.y+=.03;}
  vec2 e=p+(q-q0)*150./stretch*(ground?.6:1.1);
  vec2 m=vec2(q.x*(.85+.1*z),q.y*(.70+.08*z)+t*(ground?.02:.11+.018*z));
  float r=cloud(m,6),far=cloud(m+normalize(light-p)*.16,4);
  float v;
  if(ground){vec2 k=(e-vec2(0.,478.))/vec2(520.,100.);v=max(0.,1.-dot(k,k))*.95;}
  else{vec3 w=E(e+vec2(0.,26.));v=(w.r*.10+w.g*.42+w.b*1.12)*smoothstep(392.,318.,p.y+10.*r);}
  float x=smoothstep(.34,1.16,v+r*(ground?1.2:1.9))*smoothstep(.03,.24,v);
  float lit=sat(.50+(r-far)*2.5+r*.5);
  float weight=ground?.30:.42;d+=x*weight;l+=x*lit*weight;
 }
 l/=max(d,.001);
 float top=smoothstep(-96.,46.,p.y+22.*sin(p.x*.013+t*.2)),edge=smoothstep(612.,528.,p.y)*smoothstep(X,X-150.,abs(p.x));
 d*=top*edge;
 vec3 w=E(p);float core=w.g*.60+w.b*.62;
 float b=(1.-.42*smoothstep(230.,540.,p.y))*sat((.14+1.06*l)*(.26+1.12*core-.10*smoothstep(330.,520.,p.y)));
 vec3 c=mix(vec3(.25,.21,.40),vec3(.55,.48,.79),smoothstep(0.,.30,b));c=mix(c,vec3(.77,.71,.99),smoothstep(.26,.58,b));c=mix(c,vec3(.89,.85,1.),smoothstep(.62,1.05,b));
 float al=sat((1.-exp(-d*2.3))*(.32+.70*b));o=vec4(c*al,al);
}`;

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

/**
 * Draws the smoke on `canvas`, and the same smoke on `veil`: that one hangs
 * right behind Mickey in the ring, so work passing behind him is in the smoke.
 * Without WebGL nothing is drawn and the glow in the CSS remains.
 */
export function startSmoke(canvas: HTMLCanvasElement, veil: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false });
  const veilContext = veil.getContext("2d");
  if (!gl || !veilContext) return () => {};

  const still = window.matchMedia("(prefers-reduced-motion: reduce)");
  const shape = new Image();
  let time: WebGLUniformLocation | null = null;
  let reach: WebGLUniformLocation | null = null;
  let ready = false;
  let visible = true;
  let frame = 0;
  let drawnAt = 0;
  let quality = 0;
  let previous = 0;
  let slowFrames = 0;

  const draw = (now: number) => {
    gl.uniform1f(time, 40 + now / 1000);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    veilContext.clearRect(0, 0, veil.width, veil.height);
    veilContext.drawImage(canvas, 0, 0, veil.width, veil.height);
  };

  const resize = () => {
    if (!ready || !canvas.clientHeight) return;
    const width = (canvas.clientWidth / canvas.clientHeight) * CANVAS_HEIGHT;
    canvas.width = Math.round(width * QUALITY[quality]);
    canvas.height = Math.round(CANVAS_HEIGHT * QUALITY[quality]);
    veil.width = Math.round(canvas.width / 2);
    veil.height = Math.round(canvas.height / 2);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform1f(reach, width / 2);
    draw(still.matches ? 0 : drawnAt);
  };

  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    // Half a second of slow frames in a row: draw a little coarser.
    slowFrames = previous && now - previous > SLOW_FRAME ? slowFrames + 1 : 0;
    previous = now;
    if (slowFrames > 12 && quality < QUALITY.length - 1) {
      quality += 1;
      slowFrames = 0;
      resize();
    }
    // 30 frames per second is plenty for smoke.
    if (now - drawnAt < 30) return;
    drawnAt = now;
    draw(now);
  };

  const update = () => {
    cancelAnimationFrame(frame);
    previous = 0;
    slowFrames = 0;
    if (!ready || !visible) return;
    if (still.matches) draw(0);
    else frame = requestAnimationFrame(loop);
  };

  const setUp = () => {
    const program = createProgram(gl);
    if (!program) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, "a");
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    time = gl.getUniformLocation(program, "t");
    reach = gl.getUniformLocation(program, "X");
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, shape);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    ready = true;
    resize();
    canvas.dataset.ready = "";
    veil.dataset.ready = "";
    update();
  };

  // A phone may take the graphics card away from a tab in the background.
  const onLost = (event: Event) => {
    event.preventDefault();
    ready = false;
    cancelAnimationFrame(frame);
  };

  const resizeObserver = new ResizeObserver(resize);
  const viewObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });

  canvas.addEventListener("webglcontextlost", onLost);
  canvas.addEventListener("webglcontextrestored", setUp);
  still.addEventListener("change", update);
  resizeObserver.observe(canvas);
  viewObserver.observe(canvas);
  shape.onload = setUp;
  shape.src = "/hero/smoke-shape.png";

  return () => {
    shape.onload = null;
    cancelAnimationFrame(frame);
    resizeObserver.disconnect();
    viewObserver.disconnect();
    still.removeEventListener("change", update);
    canvas.removeEventListener("webglcontextlost", onLost);
    canvas.removeEventListener("webglcontextrestored", setUp);
  };
}
