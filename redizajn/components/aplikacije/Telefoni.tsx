"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import styles from "./aplikacije.module.css";

/**
 * Tri telefona sa pravim snimcima ekrana, u jednoj sceni iza teksta.
 *
 * Canvas je fiksiran preko celog ekrana, kao svet na pocetnoj. Sekcije
 * strane nose `data-kadar`, a scena za svaku ima raspored telefona:
 * skrol samo pretapa iz jednog rasporeda u sledeci. Tekst ostaje HTML,
 * ostar i citljiv pretrazivacima.
 *
 * Ekran telefona je MeshBasicMaterial bez tonemapinga, pa snimak ima
 * iste boje kao na pravom uredjaju. Staklo preko njega je zaseban sloj
 * koji samo dodaje odsjaj, nikad ne zatamnjuje snimak.
 */

export type EkranUlaz = { id: string; src: string; poster: string };

type Poza = { x: number; y: number; z: number; rx: number; ry: number; rz: number; s: number };
type Kadar = { telefoni: Poza[]; vid: number };

const P = (x: number, y: number, z: number, rx: number, ry: number, rz: number, s: number): Poza => ({
  x, y, z, rx, ry, rz, s,
});

/* Rasporedi. x i y su udeo polovine kadra na ravni z = 0, pa telefon
   stoji na istom mestu u kompoziciji na svakom ekranu; s je visina
   telefona kao udeo visine kadra. Redosled telefona: csp, 4s, ortak. */
const SIROKO: Record<string, Kadar> = {
  uvod: {
    vid: 1,
    telefoni: [
      P(0.36, -0.03, 0, 0.06, -0.42, 0.03, 0.8),
      P(0.1, 0.05, -3, 0.04, -0.6, 0.07, 0.78),
      P(0.72, 0.02, -2.2, 0.05, -0.2, -0.04, 0.78),
    ],
  },
  csp: {
    vid: 1,
    telefoni: [
      P(0.46, 0, 0.6, 0.02, -0.24, 0, 0.84),
      P(1.25, 0.35, -9, 0.1, -0.9, 0.2, 0.7),
      P(1.6, -0.3, -10, 0.1, -0.7, -0.2, 0.7),
    ],
  },
  "4s": {
    vid: 1,
    telefoni: [
      P(-1.3, 0.3, -9, 0.1, 0.8, -0.2, 0.7),
      P(-0.46, 0, 0.6, 0.02, 0.24, 0, 0.84),
      P(-1.6, -0.35, -10, 0.1, 0.7, 0.2, 0.7),
    ],
  },
  ortak: {
    vid: 1,
    telefoni: [
      P(1.4, 0.35, -9, 0.1, -0.8, 0.2, 0.7),
      P(1.7, -0.3, -10, 0.1, -0.7, -0.2, 0.7),
      P(0.46, 0, 0.6, 0.02, -0.24, 0, 0.84),
    ],
  },
  meri: {
    vid: 0,
    telefoni: [
      P(-0.5, 1.7, -4, 0.3, 0.3, 0, 0.6),
      P(0, 1.8, -4, 0.3, 0, 0, 0.6),
      P(0.5, 1.7, -4, 0.3, -0.3, 0, 0.6),
    ],
  },
};

/* Uspravan ekran: telefoni su u gornjem delu kadra, tekst ide ispod. */
const USPRAVNO: Record<string, Kadar> = {
  uvod: {
    vid: 1,
    telefoni: [
      P(0.04, 0.4, 0, 0.06, -0.3, 0.03, 0.5),
      P(-0.62, 0.44, -2.5, 0.04, -0.5, 0.07, 0.48),
      P(0.7, 0.42, -2.5, 0.05, -0.15, -0.05, 0.48),
    ],
  },
  csp: {
    vid: 1,
    telefoni: [
      P(0, 0.34, 0.4, 0.04, -0.2, 0, 0.56),
      P(1.6, 0.6, -9, 0.1, -0.9, 0.2, 0.5),
      P(1.9, 0.1, -10, 0.1, -0.7, -0.2, 0.5),
    ],
  },
  "4s": {
    vid: 1,
    telefoni: [
      P(-1.6, 0.6, -9, 0.1, 0.8, -0.2, 0.5),
      P(0, 0.34, 0.4, 0.04, 0.2, 0, 0.56),
      P(-1.9, 0.1, -10, 0.1, 0.7, 0.2, 0.5),
    ],
  },
  ortak: {
    vid: 1,
    telefoni: [
      P(1.6, 0.6, -9, 0.1, -0.8, 0.2, 0.5),
      P(1.9, 0.1, -10, 0.1, -0.7, -0.2, 0.5),
      P(0, 0.34, 0.4, 0.04, -0.2, 0, 0.56),
    ],
  },
  meri: {
    vid: 0,
    telefoni: [
      P(-0.5, 1.9, -4, 0.3, 0.3, 0, 0.45),
      P(0, 2, -4, 0.3, 0, 0, 0.45),
      P(0.5, 1.9, -4, 0.3, -0.3, 0, 0.45),
    ],
  },
};

/** Boja rama po telefonu: grafit, srebro, pustinjski titan. */
const RAMOVI = [0x2a2a31, 0xb9bdc7, 0x9b8b79];

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

function zaobljen(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r);
  s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h);
  s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r);
  s.quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** ShapeGeometry sa UV koordinatama preko celog pravougaonika (za snimak). */
function ploca(w: number, h: number, r: number) {
  const g = new THREE.ShapeGeometry(zaobljen(w, h, r), 24);
  const pos = g.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2] = pos.getX(i) / w + 0.5;
    uv[i * 2 + 1] = pos.getY(i) / h + 0.5;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return g;
}

export default function Telefoni({ ekrani }: { ekrani: EkranUlaz[] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 760px)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      // Bez WebGL-a strana pokazuje postere iz HTML-a (vidi .rezerva).
      return;
    }
    document.documentElement.classList.add("ima-3d");
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, mobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1;
    renderer.setClearColor(0x000000, 0);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.set(0, 0, 10);

    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(-4, 5, 6);
    scene.add(key);
    // Hladan obris sa strane: ram dobija ivicu svetla u boji brenda.
    const rim = new THREE.DirectionalLight(0x8b8cff, 1.4);
    rim.position.set(6, 1, -4);
    scene.add(rim);

    const disposables: { dispose: () => void }[] = [envRT, pmrem];
    const keep = <T extends { dispose: () => void }>(x: T) => (disposables.push(x), x);

    /* ---- geometrija telefona, deljena ---- */
    const SW = 0.432, SH = 0.96; // ekran 0.45 (iPhone 1206 × 2622, blago isecen sa strana)
    const BZ = 0.016; // okvir oko ekrana
    const W = SW + BZ * 2, H = SH + BZ * 2, D = 0.05, R = 0.07;
    const BEV = 0.012;

    const telo = keep(
      new THREE.ExtrudeGeometry(zaobljen(W - BEV * 2, H - BEV * 2, R - BEV), {
        depth: D - BEV * 2,
        bevelEnabled: true,
        bevelThickness: BEV,
        bevelSize: BEV,
        bevelSegments: 6,
        curveSegments: 28,
      })
    );
    telo.translate(0, 0, -(D - BEV * 2) / 2);
    const lice = keep(ploca(W - 0.006, H - 0.006, R - 0.004));
    const ekranG = keep(ploca(SW, SH, R - BZ - 0.004));
    const ledja = keep(ploca(W - 0.01, H - 0.01, R - 0.006));
    const kamera = keep(ploca(0.15, 0.15, 0.04));
    const sociva = keep(new THREE.CircleGeometry(0.026, 32));

    const crnoStaklo = keep(
      new THREE.MeshPhysicalMaterial({ color: 0x030304, roughness: 0.06, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04 })
    );
    const sociMat = keep(new THREE.MeshPhysicalMaterial({ color: 0x0a0a12, roughness: 0.1, metalness: 0.4, clearcoat: 1 }));

    // Odsjaj na staklu: dve meke "softbox" trake iz okruzenja, dodate na
    // snimak. Pomera se kad se telefon okrece, kao pravo staklo.
    const odsjajMat = keep(
      new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        uniforms: { uJacina: { value: 0.11 } },
        vertexShader: `varying vec3 vN; varying vec3 vV;
          void main(){ vec4 w = modelMatrix*vec4(position,1.);
            vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - w.xyz);
            gl_Position = projectionMatrix*viewMatrix*w; }`,
        fragmentShader: `varying vec3 vN; varying vec3 vV; uniform float uJacina;
          void main(){ vec3 r = reflect(-vV, normalize(vN));
            float a = smoothstep(.25,.0,abs(r.x+.35))*smoothstep(-.4,.6,r.y);
            float b = smoothstep(.08,.0,abs(r.x-.42))*.6;
            float f = pow(1.-max(dot(vN,vV),0.),3.)*.5;
            float k = (a+b)*uJacina + f*uJacina;
            gl_FragColor = vec4(vec3(k), 1.); }`,
      })
    );

    const loader = new THREE.TextureLoader();
    const host = document.createElement("div");
    host.className = styles.videoDom;
    host.setAttribute("aria-hidden", "true");
    document.body.appendChild(host);

    type Tel = { g: THREE.Group; video: HTMLVideoElement; mat: THREE.MeshBasicMaterial; vt?: THREE.VideoTexture };
    const tels: Tel[] = ekrani.map((e, i) => {
      const g = new THREE.Group();
      const ram = keep(
        new THREE.MeshPhysicalMaterial({
          color: RAMOVI[i % RAMOVI.length],
          metalness: 1,
          roughness: 0.26,
          clearcoat: 0.5,
          clearcoatRoughness: 0.2,
        })
      );
      const body = new THREE.Mesh(telo, ram);
      g.add(body);

      const front = new THREE.Mesh(lice, crnoStaklo);
      front.position.z = D / 2 + 0.0004;
      g.add(front);

      const poster = keep(loader.load(e.poster));
      poster.colorSpace = THREE.SRGBColorSpace;
      const mat = keep(new THREE.MeshBasicMaterial({ map: poster, toneMapped: false }));
      const screen = new THREE.Mesh(ekranG, mat);
      screen.position.z = D / 2 + 0.0009;
      g.add(screen);

      // Bez rupe za kameru: snimci su sa iPhone-a i vec imaju Dynamic Island.

      const glare = new THREE.Mesh(ekranG, odsjajMat);
      glare.position.z = D / 2 + 0.0015;
      g.add(glare);

      // Ledja: mat staklo u boji rama i ostrvo sa kamerama.
      const backMat = keep(
        new THREE.MeshPhysicalMaterial({ color: RAMOVI[i % RAMOVI.length], roughness: 0.55, metalness: 0.2 })
      );
      const back = new THREE.Mesh(ledja, backMat);
      back.rotation.y = Math.PI;
      back.position.z = -D / 2 - 0.0004;
      g.add(back);
      const bump = new THREE.Mesh(kamera, crnoStaklo);
      bump.rotation.y = Math.PI;
      bump.position.set(W / 2 - 0.1, H / 2 - 0.1, -D / 2 - 0.004);
      g.add(bump);
      for (const [lx, ly] of [[-0.035, 0.035], [0.035, 0.035], [-0.035, -0.035]]) {
        const s = new THREE.Mesh(sociva, sociMat);
        s.rotation.y = Math.PI;
        s.position.set(W / 2 - 0.1 - lx, H / 2 - 0.1 + ly, -D / 2 - 0.006);
        g.add(s);
      }

      scene.add(g);

      const video = document.createElement("video");
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.preload = "auto";
      video.src = e.src;
      host.appendChild(video);
      const tel: Tel = { g, video, mat };
      video.addEventListener(
        "playing",
        () => {
          if (tel.vt) return;
          const vt = new THREE.VideoTexture(video);
          vt.colorSpace = THREE.SRGBColorSpace;
          tel.vt = vt;
          disposables.push(vt);
          mat.map = vt;
          mat.needsUpdate = true;
        },
        { once: true }
      );
      return tel;
    });

    /* ---- kadrovi sa strane ---- */
    const sekcije = Array.from(document.querySelectorAll<HTMLElement>("[data-kadar]"));

    let vw = 1, vh = 1, uspravno = false;
    let siroko = SIROKO;
    const resize = () => {
      const w = window.innerWidth, h = window.innerHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      vh = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      vw = vh * camera.aspect;
      uspravno = w / h < 0.85;
      siroko = SIROKO;
      // Uvod: na uzim sirokim ekranima (oko 1000-1300 px) levi telefon bi
      // usao u naslov. Tada se telefoni malo smanje i pomere udesno, tek
      // toliko da leva ivica 4S telefona ostane desno od bloka sa tekstom.
      const tekst = document.querySelector<HTMLElement>("[data-uvod-tekst]");
      if (!uspravno && tekst) {
        const granica = (2 * (tekst.getBoundingClientRect().right + 16)) / w - 1;
        const ivica = (c: number) => SIROKO.uvod.telefoni[1].x - (c * 0.3) / camera.aspect;
        const visak = granica - ivica(1);
        if (visak > 0) {
          const c = Math.max(0.84, 1 - visak * 0.8);
          const pomak = Math.max(0, granica - ivica(c)) / (1 - SIROKO.uvod.telefoni[1].x);
          siroko = {
            ...SIROKO,
            uvod: {
              vid: SIROKO.uvod.vid,
              telefoni: SIROKO.uvod.telefoni.map((p) => ({ ...p, x: p.x + pomak * (1 - p.x), s: p.s * c })),
            },
          };
        }
      }
    };
    resize();
    window.addEventListener("resize", resize);

    const mis = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mis.tx = (e.clientX / window.innerWidth) * 2 - 1;
      mis.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);

    /** Trenutni raspored: pretapanje izmedju dve susedne sekcije. */
    const stanje = (): Kadar => {
      const mapa = uspravno ? USPRAVNO : siroko;
      const mid = window.innerHeight / 2;
      const c = sekcije.map((s) => {
        const r = s.getBoundingClientRect();
        return r.top + r.height / 2 - mid;
      });
      const k = (i: number) => mapa[sekcije[i].dataset.kadar || "uvod"] || mapa.uvod;
      if (!sekcije.length) return mapa.uvod;
      if (c[0] >= 0) return k(0);
      for (let i = 0; i < sekcije.length - 1; i++) {
        if (c[i] <= 0 && c[i + 1] > 0) {
          const t = smooth(0.18, 0.82, -c[i] / (c[i + 1] - c[i]));
          const a = k(i), b = k(i + 1);
          return {
            vid: lerp(a.vid, b.vid, t),
            telefoni: a.telefoni.map((p, j) => {
              const q = b.telefoni[j];
              return P(lerp(p.x, q.x, t), lerp(p.y, q.y, t), lerp(p.z, q.z, t), lerp(p.rx, q.rx, t),
                lerp(p.ry, q.ry, t), lerp(p.rz, q.rz, t), lerp(p.s, q.s, t));
            }),
          };
        }
      }
      return k(sekcije.length - 1);
    };

    // Ulazak: telefoni dolaze iz dubine prvih 1,4 s.
    const t0 = performance.now();
    let trenutno: Kadar | null = null;
    let raf = 0;
    let vidljivo = true;
    let pusta = false;

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const cilj = stanje();
      // Meko pracenje skrola, da i nagli skok kroz stranu izgleda kao pokret kamere.
      if (!trenutno) trenutno = cilj;
      const f = reduce ? 1 : 0.12;
      trenutno = {
        vid: lerp(trenutno.vid, cilj.vid, f),
        telefoni: trenutno.telefoni.map((p, j) => {
          const q = cilj.telefoni[j];
          return P(lerp(p.x, q.x, f), lerp(p.y, q.y, f), lerp(p.z, q.z, f), lerp(p.rx, q.rx, f),
            lerp(p.ry, q.ry, f), lerp(p.rz, q.rz, f), lerp(p.s, q.s, f));
        }),
      };

      const op = Math.min(Math.max(trenutno.vid, 0), 1);
      canvas.style.opacity = op.toFixed(3);
      const sad = op > 0.01;
      if (sad !== vidljivo) vidljivo = sad;
      const treba = vidljivo && !document.hidden;
      if (treba && !pusta) {
        tels.forEach((t) => t.video.play().catch(() => {}));
        pusta = true;
      } else if (!treba && pusta) {
        tels.forEach((t) => t.video.pause());
        pusta = false;
      }
      if (!vidljivo) return;

      const ulaz = reduce ? 1 : smooth(0, 1400, now - t0);
      const sec = now / 1000;
      mis.x = lerp(mis.x, mis.tx, 0.05);
      mis.y = lerp(mis.y, mis.ty, 0.05);

      tels.forEach((t, i) => {
        const p = trenutno!.telefoni[i];
        const plut = reduce ? 0 : Math.sin(sec * 0.7 + i * 1.7) * 0.012;
        t.g.position.set((p.x * vw) / 2, (p.y * vh) / 2 + plut * vh * 0.1, p.z - (1 - ulaz) * 6);
        t.g.rotation.set(p.rx + mis.y * 0.05, p.ry + mis.x * 0.14 + (1 - ulaz) * 0.6, p.rz + plut * 0.6);
        t.g.scale.setScalar((p.s * vh) / H);
      });
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(tick);

    const onVis = () => {
      if (document.hidden) {
        tels.forEach((t) => t.video.pause());
        pusta = false;
      }
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("visibilitychange", onVis);
      tels.forEach((t) => {
        t.video.pause();
        t.video.removeAttribute("src");
        t.video.load();
      });
      host.remove();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      document.documentElement.classList.remove("ima-3d");
    };
  }, [ekrani]);

  return <canvas ref={canvasRef} className={styles.scena} aria-hidden="true" />;
}
