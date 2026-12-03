"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { config } from "@/data/config";
import { usePreloader } from "@/components/preloader";
import { cn } from "@/lib/utils";

const CARD_WIDTH = 1.68;
const CARD_HEIGHT = 2.38;
const CARD_DEPTH = 0.055;
const CARD_RADIUS = 0.14;
const STRAP_SEGMENTS = 26;
const STRAP_WIDTH = 0.22;
const STRAP_ANCHOR = new THREE.Vector3(0, 3.05, -0.04);

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createRoundedRectShape(width: number, height: number, radius: number) {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function createStrapTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#111520";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle woven diagonal ribs
  ctx.strokeStyle = "rgba(255,255,255,0.05)";
  ctx.lineWidth = 2;
  for (let y = -256; y < canvas.height + 256; y += 12) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(canvas.width, y + 64);
    ctx.stroke();
  }

  // Edge stitching
  ctx.fillStyle = "rgba(56, 189, 248, 0.35)";
  ctx.fillRect(10, 0, 4, canvas.height);
  ctx.fillRect(canvas.width - 14, 0, 4, canvas.height);

  // Repeating vertical label along strap
  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "rgba(226, 232, 240, 0.55)";
  ctx.font = "bold 26px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("NGOC THANG  •  FULL-STACK DEV  •  2026", 0, 0);
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(1, 2);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function paintFrontCard(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  photo: HTMLImageElement | null
) {
  ctx.clearRect(0, 0, w, h);

  // Deep cosmic card gradient
  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#0b101d");
  bg.addColorStop(0.55, "#111827");
  bg.addColorStop(1, "#090d16");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  // Ambient glow orb
  const glow = ctx.createRadialGradient(w * 0.8, h * 0.16, 20, w * 0.8, h * 0.16, 460);
  glow.addColorStop(0, "rgba(56, 189, 248, 0.24)");
  glow.addColorStop(0.5, "rgba(139, 92, 246, 0.12)");
  glow.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  // Subtle dot grid
  ctx.fillStyle = "rgba(148, 163, 184, 0.12)";
  for (let gx = 48; gx < w - 40; gx += 36) {
    for (let gy = 48; gy < h - 40; gy += 36) {
      ctx.fillRect(gx, gy, 2.5, 2.5);
    }
  }

  // Outer inner hairline border
  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 4;
  drawRoundedRectPath(ctx, 26, 26, w - 52, h - 52, 46);
  ctx.stroke();

  // Top punch slot visual
  ctx.fillStyle = "#05070c";
  drawRoundedRectPath(ctx, w / 2 - 90, 56, 180, 32, 16);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Pass header + status pill
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 26px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.textAlign = "left";
  ctx.fillText("DEV PASS  //  #026", 68, 152);

  // Status badge
  ctx.fillStyle = "rgba(16, 185, 129, 0.14)";
  drawRoundedRectPath(ctx, w - 310, 120, 242, 46, 23);
  ctx.fill();
  ctx.strokeStyle = "rgba(52, 211, 153, 0.5)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#34d399";
  ctx.beginPath();
  ctx.arc(w - 282, 143, 7, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#a7f3d0";
  ctx.font = "600 22px system-ui, -apple-system, sans-serif";
  ctx.textAlign = "left";
  ctx.fillText("OPEN TO WORK", w - 262, 151);

  // Avatar frame
  const avatarSize = 420;
  const avatarX = (w - avatarSize) / 2;
  const avatarY = 215;

  // Gradient ring around portrait
  const ringGrad = ctx.createLinearGradient(
    avatarX,
    avatarY,
    avatarX + avatarSize,
    avatarY + avatarSize
  );
  ringGrad.addColorStop(0, "#38bdf8");
  ringGrad.addColorStop(0.5, "#818cf8");
  ringGrad.addColorStop(1, "#34d399");

  ctx.save();
  drawRoundedRectPath(ctx, avatarX - 8, avatarY - 8, avatarSize + 16, avatarSize + 16, 56);
  ctx.fillStyle = ringGrad;
  ctx.fill();

  drawRoundedRectPath(ctx, avatarX, avatarY, avatarSize, avatarSize, 48);
  ctx.clip();
  ctx.fillStyle = "#1e293b";
  ctx.fillRect(avatarX, avatarY, avatarSize, avatarSize);

  if (photo && photo.complete && photo.naturalWidth > 0) {
    const scale = Math.max(
      avatarSize / photo.naturalWidth,
      avatarSize / photo.naturalHeight
    );
    const drawW = photo.naturalWidth * scale;
    const drawH = photo.naturalHeight * scale;
    const dx = avatarX + (avatarSize - drawW) / 2;
    const dy = avatarY + (avatarSize - drawH) * 0.4;
    ctx.drawImage(photo, dx, dy, drawW, drawH);
  } else {
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "bold 120px system-ui, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("NT", w / 2, avatarY + avatarSize / 2);
  }
  ctx.restore();

  // Name & Title
  ctx.textAlign = "center";
  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 68px system-ui, -apple-system, sans-serif";
  ctx.fillText(config.author, w / 2, 725);

  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 32px system-ui, -apple-system, sans-serif";
  ctx.fillText("Full-Stack Web Developer", w / 2, 778);

  // Subtle divider
  const lineGrad = ctx.createLinearGradient(80, 0, w - 80, 0);
  lineGrad.addColorStop(0, "rgba(255,255,255,0)");
  lineGrad.addColorStop(0.5, "rgba(148,163,184,0.4)");
  lineGrad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.strokeStyle = lineGrad;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(80, 822);
  ctx.lineTo(w - 80, 822);
  ctx.stroke();

  // Info cards
  const infoItems = [
    { label: "STACK", value: "Next.js  •  React  •  3D / WebGL" },
    { label: "EMAIL", value: config.email },
    { label: "GITHUB", value: "@lavang390-max" },
  ];

  infoItems.forEach((item, idx) => {
    const boxY = 860 + idx * 116;
    ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
    drawRoundedRectPath(ctx, 72, boxY, w - 144, 92, 22);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.textAlign = "left";
    ctx.fillStyle = "#64748b";
    ctx.font = "700 20px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.fillText(item.label, 102, boxY + 34);

    ctx.fillStyle = "#e2e8f0";
    ctx.font = "500 28px system-ui, -apple-system, sans-serif";
    ctx.fillText(item.value, 102, boxY + 70);
  });

  // Footer barcode + hint
  const barcodeY = 1248;
  const barWidths = [6, 3, 9, 4, 3, 8, 5, 3, 10, 4, 6, 3, 8, 4, 5, 9, 3, 6, 4, 7, 3, 9, 5];
  let bx = 76;
  ctx.fillStyle = "rgba(226, 232, 240, 0.38)";
  for (let i = 0; i < barWidths.length; i++) {
    const bw = barWidths[i];
    ctx.fillRect(bx, barcodeY, bw, 56);
    bx += bw + (i % 2 === 0 ? 7 : 10);
  }

  ctx.textAlign = "right";
  ctx.fillStyle = "#94a3b8";
  ctx.font = "600 20px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("DRAG  •  CLICK TO ZOOM", w - 74, barcodeY + 36);
}

function paintBackCard(ctx: CanvasRenderingContext2D, w: number, h: number) {
  ctx.clearRect(0, 0, w, h);

  const bg = ctx.createLinearGradient(0, 0, w, h);
  bg.addColorStop(0, "#090d16");
  bg.addColorStop(0.5, "#101726");
  bg.addColorStop(1, "#0b101d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
  ctx.lineWidth = 4;
  drawRoundedRectPath(ctx, 26, 26, w - 52, h - 52, 46);
  ctx.stroke();

  // Top punch slot
  ctx.fillStyle = "#05070c";
  drawRoundedRectPath(ctx, w / 2 - 90, 56, 180, 32, 16);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.22)";
  ctx.lineWidth = 3;
  ctx.stroke();

  ctx.textAlign = "left";
  ctx.fillStyle = "#38bdf8";
  ctx.font = "700 26px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText("CORE CAPABILITIES", 76, 170);

  ctx.fillStyle = "#f8fafc";
  ctx.font = "800 50px system-ui, -apple-system, sans-serif";
  ctx.fillText("Interactive Web", 76, 236);
  ctx.fillText("& 3D Engineering", 76, 296);

  const chips = [
    "TypeScript",
    "Next.js",
    "React",
    "Three.js",
    "GSAP",
    "Tailwind CSS",
    "Node.js",
    "PostgreSQL",
    "Docker",
  ];

  let cx = 76;
  let cy = 365;
  ctx.font = "600 26px system-ui, -apple-system, sans-serif";
  chips.forEach((chip) => {
    const tw = ctx.measureText(chip).width + 52;
    if (cx + tw > w - 76) {
      cx = 76;
      cy += 76;
    }
    ctx.fillStyle = "rgba(56, 189, 248, 0.1)";
    drawRoundedRectPath(ctx, cx, cy, tw, 56, 28);
    ctx.fill();
    ctx.strokeStyle = "rgba(56, 189, 248, 0.32)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#e2e8f0";
    ctx.fillText(chip, cx + 26, cy + 37);
    cx += tw + 16;
  });

  // Quote box
  ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
  drawRoundedRectPath(ctx, 76, 700, w - 152, 220, 28);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 29px system-ui, -apple-system, sans-serif";
  ctx.fillText("“Turning bold ideas into fluid,", 110, 774);
  ctx.fillText("memorable 3D digital products.”", 110, 822);
  ctx.fillStyle = "#38bdf8";
  ctx.font = "600 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(`— ${config.author}`, 110, 882);

  // Decorative matrix pattern (stylized QR)
  const qrSize = 210;
  const qrX = 76;
  const qrY = 1040;
  ctx.fillStyle = "#f8fafc";
  drawRoundedRectPath(ctx, qrX, qrY, qrSize, qrSize, 20);
  ctx.fill();
  ctx.fillStyle = "#090d16";
  const cell = 18;
  const seed = [
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 0, 1, 1, 0, 1,
    1, 1, 1, 0, 1, 1, 1, 1, 1,
    0, 1, 0, 1, 0, 1, 0, 1, 0,
    1, 0, 1, 1, 1, 0, 1, 0, 1,
    0, 1, 1, 0, 1, 1, 0, 1, 0,
    1, 1, 1, 0, 1, 0, 1, 0, 1,
    1, 0, 1, 1, 0, 1, 0, 1, 1,
    1, 1, 1, 0, 1, 1, 1, 0, 1,
  ];
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (seed[row * 9 + col]) {
        ctx.fillRect(qrX + 24 + col * cell, qrY + 24 + row * cell, cell - 2, cell - 2);
      }
    }
  }

  ctx.textAlign = "left";
  ctx.fillStyle = "#f8fafc";
  ctx.font = "700 30px system-ui, -apple-system, sans-serif";
  ctx.fillText("ngocthang.site", 320, 1110);
  ctx.fillStyle = "#94a3b8";
  ctx.font = "500 24px ui-monospace, SFMono-Regular, Menlo, monospace";
  ctx.fillText(config.phone, 320, 1158);
  ctx.fillText("CLICK TO FLIP BACK", 320, 1212);
}

const LanyardCard = ({ className }: { className?: string }) => {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const { isLoading } = usePreloader();
  const isLoadingRef = useRef(isLoading);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    isLoadingRef.current = isLoading;
  }, [isLoading]);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const container = containerRef.current;
    if (!wrapper || !container) return;

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 560;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, -0.05, 8.9);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(renderer.domElement);

    // Lighting for glossy clearcoat card & chrome clasp
    const ambient = new THREE.AmbientLight(0xffffff, 1.55);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.25);
    keyLight.position.set(3, 5, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.65);
    rimLight.position.set(-4, 2, 3);
    scene.add(rimLight);

    const backLight = new THREE.DirectionalLight(0x818cf8, 1.25);
    backLight.position.set(2, -2, -5);
    scene.add(backLight);

    // Dynamic woven lanyard ribbon mesh
    const strapGeo = new THREE.BufferGeometry();
    const vertexCount = (STRAP_SEGMENTS + 1) * 2;
    const strapPositions = new Float32Array(vertexCount * 3);
    const strapUvs = new Float32Array(vertexCount * 2);
    const strapIndices: number[] = [];

    for (let i = 0; i <= STRAP_SEGMENTS; i++) {
      const v = i / STRAP_SEGMENTS;
      strapUvs[i * 4] = 0;
      strapUvs[i * 4 + 1] = v;
      strapUvs[i * 4 + 2] = 1;
      strapUvs[i * 4 + 3] = v;
      if (i < STRAP_SEGMENTS) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        strapIndices.push(a, b, c, b, d, c);
      }
    }
    strapGeo.setAttribute("position", new THREE.BufferAttribute(strapPositions, 3));
    strapGeo.setAttribute("uv", new THREE.BufferAttribute(strapUvs, 2));
    strapGeo.setIndex(strapIndices);

    const strapTexture = createStrapTexture();
    const strapMat = new THREE.MeshStandardMaterial({
      map: strapTexture,
      roughness: 0.72,
      metalness: 0.08,
      side: THREE.DoubleSide,
    });
    const strapMesh = new THREE.Mesh(strapGeo, strapMat);
    strapMesh.frustumCulled = false;
    scene.add(strapMesh);

    // Badge pivot group (origin at top clip ring)
    const badgePivot = new THREE.Group();
    const normalPivotY = 0.88;
    const zoomedPivotY = 1.18;
    badgePivot.position.set(0, normalPivotY + 3.8, 0);
    scene.add(badgePivot);

    // Chrome clip hardware
    const metalMat = new THREE.MeshStandardMaterial({
      color: 0xd4d8e2,
      metalness: 0.9,
      roughness: 0.2,
    });

    const ringGeo = new THREE.TorusGeometry(0.11, 0.022, 14, 32);
    const ringMesh = new THREE.Mesh(ringGeo, metalMat);
    ringMesh.position.set(0, -0.02, 0);
    badgePivot.add(ringMesh);

    const claspGeo = new THREE.BoxGeometry(0.22, 0.2, 0.08);
    const claspMesh = new THREE.Mesh(claspGeo, metalMat);
    claspMesh.position.set(0, -0.15, 0);
    badgePivot.add(claspMesh);

    const hookGeo = new THREE.CylinderGeometry(0.032, 0.032, 0.16, 16);
    const hookMesh = new THREE.Mesh(hookGeo, metalMat);
    hookMesh.position.set(0, -0.27, 0);
    badgePivot.add(hookMesh);

    // Card assembly hung below clip
    const cardGroup = new THREE.Group();
    cardGroup.position.set(0, -0.34 - CARD_HEIGHT / 2, 0);
    badgePivot.add(cardGroup);

    // Rounded extruded card body
    const cardShape = createRoundedRectShape(CARD_WIDTH, CARD_HEIGHT, CARD_RADIUS);
    const extrudeGeo = new THREE.ExtrudeGeometry(cardShape, {
      depth: CARD_DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.012,
      bevelSize: 0.012,
      bevelSegments: 4,
      curveSegments: 16,
    });
    extrudeGeo.center();

    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: 0x161b26,
      metalness: 0.55,
      roughness: 0.3,
      clearcoat: 0.6,
      clearcoatRoughness: 0.25,
    });
    const cardBody = new THREE.Mesh(extrudeGeo, bodyMat);
    cardBody.frustumCulled = false;
    cardGroup.add(cardBody);

    // Normalized-UV rounded face geometry for crisp textures
    const faceShape = createRoundedRectShape(
      CARD_WIDTH - 0.03,
      CARD_HEIGHT - 0.03,
      CARD_RADIUS - 0.01
    );
    const faceGeo = new THREE.ShapeGeometry(faceShape, 16);
    const posAttr = faceGeo.attributes.position;
    const uvArray = new Float32Array(posAttr.count * 2);
    for (let i = 0; i < posAttr.count; i++) {
      const px = posAttr.getX(i);
      const py = posAttr.getY(i);
      uvArray[i * 2] = (px + (CARD_WIDTH - 0.03) / 2) / (CARD_WIDTH - 0.03);
      uvArray[i * 2 + 1] = (py + (CARD_HEIGHT - 0.03) / 2) / (CARD_HEIGHT - 0.03);
    }
    faceGeo.setAttribute("uv", new THREE.BufferAttribute(uvArray, 2));

    // Front texture canvas
    const frontCanvas = document.createElement("canvas");
    frontCanvas.width = 1024;
    frontCanvas.height = 1440;
    const frontCtx = frontCanvas.getContext("2d")!;
    paintFrontCard(frontCtx, frontCanvas.width, frontCanvas.height, null);
    const frontTexture = new THREE.CanvasTexture(frontCanvas);
    frontTexture.colorSpace = THREE.SRGBColorSpace;
    frontTexture.anisotropy = 8;

    const photoImg = new Image();
    photoImg.src = "/assets/badge-photo.jpg";
    photoImg.onload = () => {
      paintFrontCard(frontCtx, frontCanvas.width, frontCanvas.height, photoImg);
      frontTexture.needsUpdate = true;
    };

    const frontMat = new THREE.MeshPhysicalMaterial({
      map: frontTexture,
      roughness: 0.24,
      metalness: 0.06,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });
    const frontFace = new THREE.Mesh(faceGeo, frontMat);
    frontFace.frustumCulled = false;
    frontFace.position.z = CARD_DEPTH / 2 + 0.013;
    cardGroup.add(frontFace);

    // Back texture canvas
    const backCanvas = document.createElement("canvas");
    backCanvas.width = 1024;
    backCanvas.height = 1440;
    const backCtx = backCanvas.getContext("2d")!;
    paintBackCard(backCtx, backCanvas.width, backCanvas.height);
    const backTexture = new THREE.CanvasTexture(backCanvas);
    backTexture.colorSpace = THREE.SRGBColorSpace;
    backTexture.anisotropy = 8;

    const backMat = new THREE.MeshPhysicalMaterial({
      map: backTexture,
      roughness: 0.24,
      metalness: 0.06,
      clearcoat: 0.9,
      clearcoatRoughness: 0.14,
    });
    const backFace = new THREE.Mesh(faceGeo, backMat);
    backFace.frustumCulled = false;
    backFace.rotation.y = Math.PI;
    backFace.position.z = -(CARD_DEPTH / 2 + 0.013);
    cardGroup.add(backFace);

    // Raycaster so empty canvas pixels pass clicks/hovers through to Hero & Spline
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    const hitTargets = [cardBody, frontFace, backFace, claspMesh, ringMesh, strapMesh];

    // Physics state
    let hasDropped = false;
    let offsetY = 3.8;
    let velY = 0;
    let offsetX = 0;
    let velX = 0;
    let angleZ = 0.1;
    let velZ = 0;
    let tiltX = 0;
    let hoverTiltX = 0;
    let hoverTiltY = 0;
    let spinY = 0;
    let velSpin = 0;
    let targetSpinY = 0;

    let zoomed = false;
    let currentScale = 1;
    let scaleVel = 0;
    let currentPosZ = 0;
    let currentPivotY = normalPivotY;

    let dragging = false;
    let hovered = false;
    let pointerStartX = 0;
    let pointerStartY = 0;
    let prevPointerX = 0;
    let prevPointerY = 0;
    let flingVx = 0;
    let flingVy = 0;
    let dragDistance = 0;
    let targetDragX = 0;
    let targetDragY = 0;

    const toggleZoom = () => {
      zoomed = !zoomed;
      scaleVel += zoomed ? 2.4 : -2.0;
      velZ += zoomed ? 0.18 : -0.15;
    };

    // A single click zooms, a double click flips. The zoom is delayed briefly
    // so that the two clicks of a double click don't zoom in and out first.
    const CLICK_DELAY_MS = 250;
    let pendingZoomTimer: ReturnType<typeof setTimeout> | null = null;
    const cancelPendingZoom = () => {
      if (pendingZoomTimer !== null) {
        clearTimeout(pendingZoomTimer);
        pendingZoomTimer = null;
      }
    };
    const scheduleZoom = () => {
      cancelPendingZoom();
      pendingZoomTimer = setTimeout(() => {
        pendingZoomTimer = null;
        toggleZoom();
      }, CLICK_DELAY_MS);
    };

    const triggerFlip = () => {
      cancelPendingZoom();
      targetSpinY += Math.PI;
      velSpin += 2.2;
      velZ += 0.25;
    };

    const updateHitTest = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        if (hovered) {
          hovered = false;
          wrapper.style.pointerEvents = "none";
          hoverTiltX = 0;
          hoverTiltY = 0;
        }
        return;
      }
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -(((clientY - rect.top) / rect.height) * 2 - 1);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      const isHit = hits.length > 0;
      if (isHit !== hovered) {
        hovered = isHit;
        wrapper.style.pointerEvents = isHit || dragging ? "auto" : "none";
        if (!isHit) {
          hoverTiltX = 0;
          hoverTiltY = 0;
        }
      }
      if (isHit) {
        hoverTiltY = pointerNdc.x * 0.34;
        hoverTiltX = -pointerNdc.y * 0.22;
      }
    };

    const onWindowPointerMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - pointerStartX;
        const dy = e.clientY - pointerStartY;
        const stepDx = e.clientX - prevPointerX;
        const stepDy = e.clientY - prevPointerY;
        prevPointerX = e.clientX;
        prevPointerY = e.clientY;
        flingVx = flingVx * 0.45 + stepDx * 0.55;
        flingVy = flingVy * 0.45 + stepDy * 0.55;
        dragDistance = Math.hypot(dx, dy);
        // Stronger, wider elastic pull range
        targetDragX = THREE.MathUtils.clamp(dx * 0.0135, -1.55, 1.55);
        targetDragY = THREE.MathUtils.clamp(-dy * 0.0115, -0.82, 0.72);
      } else {
        updateHitTest(e.clientX, e.clientY);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      setIsDragging(true);
      wrapper.style.pointerEvents = "auto";
      dragDistance = 0;
      flingVx = 0;
      flingVy = 0;
      pointerStartX = e.clientX;
      pointerStartY = e.clientY;
      prevPointerX = e.clientX;
      prevPointerY = e.clientY;
      targetDragX = offsetX;
      targetDragY = offsetY;
      renderer.domElement.setPointerCapture(e.pointerId);
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      setIsDragging(false);
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
      if (dragDistance < 8) {
        scheduleZoom();
      } else {
        // Strong momentum fling on release
        velX += THREE.MathUtils.clamp(flingVx * 0.14, -7.5, 7.5);
        velY += THREE.MathUtils.clamp(-flingVy * 0.12, -5.5, 5.5);
        velZ += THREE.MathUtils.clamp(-flingVx * 0.08, -4.5, 4.5);
        velSpin += THREE.MathUtils.clamp(flingVx * 0.06, -4, 4);
      }
      updateHitTest(e.clientX, e.clientY);
    };

    // The browser can cancel a pointer mid-drag (touch turned into a scroll,
    // window lost focus...). End the drag without zooming or flinging.
    const onPointerCancel = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      setIsDragging(false);
      if (renderer.domElement.hasPointerCapture(e.pointerId)) {
        renderer.domElement.releasePointerCapture(e.pointerId);
      }
      hovered = false;
      hoverTiltX = 0;
      hoverTiltY = 0;
      wrapper.style.pointerEvents = "none";
    };

    const domEl = renderer.domElement;
    window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
    domEl.addEventListener("pointerdown", onPointerDown);
    domEl.addEventListener("pointerup", onPointerUp);
    domEl.addEventListener("pointercancel", onPointerCancel);
    domEl.addEventListener("dblclick", triggerFlip);

    // Resize observer
    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = entry.contentRect.width;
      const h = entry.contentRect.height;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const curvePoints = [
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
      new THREE.Vector3(),
    ];
    const clock = new THREE.Clock();
    let elapsed = 0;
    let rafId = 0;

    const animate = () => {
      const dt = Math.min(clock.getDelta(), 0.033);
      elapsed += dt;

      if (!hasDropped && !isLoadingRef.current) {
        hasDropped = true;
        velY = -0.35;
        velZ = -0.14;
      }

      // Smooth zoom spring (scale & depth & vertical pivot)
      const targetScale = zoomed ? 1.26 : 1;
      scaleVel += (65 * (targetScale - currentScale) - 9.5 * scaleVel) * dt;
      currentScale += scaleVel * dt;

      const targetZ = zoomed ? 0.9 : 0;
      currentPosZ += (targetZ - currentPosZ) * Math.min(1, dt * 10);

      const targetPivotY = zoomed ? zoomedPivotY : normalPivotY;
      currentPivotY += (targetPivotY - currentPivotY) * Math.min(1, dt * 10);

      if (dragging) {
        offsetX += (targetDragX - offsetX) * Math.min(1, dt * 20);
        offsetY += (targetDragY - offsetY) * Math.min(1, dt * 20);
        const desiredAngleZ = -offsetX * 0.5 + THREE.MathUtils.clamp(-flingVx * 0.015, -0.35, 0.35);
        angleZ += (desiredAngleZ - angleZ) * Math.min(1, dt * 14);
        velZ = 0;
        velX = 0;
        velY = 0;
      } else if (hasDropped) {
        // Elastic damped spring pendulum return (livelier bounce & swing)
        velX += (-22 * offsetX - 3.2 * velX) * dt;
        offsetX += velX * dt;

        velY += (-28 * offsetY - 4.1 * velY) * dt;
        offsetY += velY * dt;

        const breeze = Math.sin(elapsed * 1.45) * 0.04;
        const targetZAngle = breeze - offsetX * 0.3;
        velZ += (18 * (targetZAngle - angleZ) - 2.3 * velZ) * dt;
        angleZ += velZ * dt;
      }

      const targetTiltX = hoverTiltX + Math.cos(elapsed * 0.95) * 0.025;
      tiltX += (targetTiltX - tiltX) * Math.min(1, dt * 9);

      const desiredSpinY = targetSpinY + hoverTiltY;
      velSpin += (38 * (desiredSpinY - spinY) - 6.5 * velSpin) * dt;
      spinY += velSpin * dt;

      badgePivot.position.set(offsetX, currentPivotY + offsetY, currentPosZ);
      badgePivot.rotation.set(tiltX, spinY, angleZ);
      badgePivot.scale.setScalar(currentScale);

      // Update dynamic strap ribbon from top anchor to ring
      const endPos = new THREE.Vector3(
        badgePivot.position.x,
        badgePivot.position.y + 0.03 * currentScale,
        badgePivot.position.z - 0.01
      );
      const mid1 = new THREE.Vector3().lerpVectors(STRAP_ANCHOR, endPos, 0.33);
      mid1.x *= 0.42;
      mid1.z += 0.08;

      const mid2 = new THREE.Vector3().lerpVectors(STRAP_ANCHOR, endPos, 0.72);
      mid2.x = THREE.MathUtils.lerp(mid1.x, endPos.x, 0.65);
      mid2.z += 0.1;

      curvePoints[0].copy(STRAP_ANCHOR);
      curvePoints[1].copy(mid1);
      curvePoints[2].copy(mid2);
      curvePoints[3].copy(endPos);

      const curve = new THREE.CatmullRomCurve3(curvePoints);
      const posArr = strapGeo.attributes.position.array as Float32Array;
      const halfW = STRAP_WIDTH / 2;

      for (let i = 0; i <= STRAP_SEGMENTS; i++) {
        const t = i / STRAP_SEGMENTS;
        const pt = curve.getPoint(t);
        const twist = spinY * t * 0.18;
        const cosT = Math.cos(twist);
        const sinT = Math.sin(twist);

        const idx = i * 6;
        posArr[idx] = pt.x - halfW * cosT;
        posArr[idx + 1] = pt.y;
        posArr[idx + 2] = pt.z + halfW * sinT;

        posArr[idx + 3] = pt.x + halfW * cosT;
        posArr[idx + 4] = pt.y;
        posArr[idx + 5] = pt.z - halfW * sinT;
      }
      strapGeo.attributes.position.needsUpdate = true;
      strapGeo.computeVertexNormals();

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    // Run the loop only while the card is on screen and the tab is visible.
    let isOnScreen = true;
    const startLoop = () => {
      if (rafId || !isOnScreen || document.hidden) return;
      clock.getDelta(); // drop the time spent paused
      rafId = window.requestAnimationFrame(animate);
    };
    const stopLoop = () => {
      if (!rafId) return;
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    };
    const intersectionObserver = new IntersectionObserver((entries) => {
      isOnScreen = entries.some((entry) => entry.isIntersecting);
      if (isOnScreen) startLoop();
      else stopLoop();
    });
    intersectionObserver.observe(wrapper);
    const onVisibilityChange = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    startLoop();

    return () => {
      stopLoop();
      cancelPendingZoom();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onWindowPointerMove);
      domEl.removeEventListener("pointerdown", onPointerDown);
      domEl.removeEventListener("pointerup", onPointerUp);
      domEl.removeEventListener("pointercancel", onPointerCancel);
      domEl.removeEventListener("dblclick", triggerFlip);
      strapGeo.dispose();
      strapMat.dispose();
      strapTexture.dispose();
      ringGeo.dispose();
      claspGeo.dispose();
      hookGeo.dispose();
      metalMat.dispose();
      extrudeGeo.dispose();
      bodyMat.dispose();
      faceGeo.dispose();
      frontTexture.dispose();
      frontMat.dispose();
      backTexture.dispose();
      backMat.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, []);

  return (
    <div
      ref={wrapperRef}
      style={{ pointerEvents: "none" }}
      className={cn(
        "select-none touch-none",
        isDragging ? "cursor-grabbing" : "cursor-grab",
        className
      )}
    >
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};

export default LanyardCard;
