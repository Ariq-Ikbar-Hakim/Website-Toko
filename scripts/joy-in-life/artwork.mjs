/**
 * Ilustrasi contoh untuk gantungan kunci Joy In Life.
 * Semua karakter digambar khusus untuk proyek ini (bukan karakter anime/game milik pihak lain),
 * jadi aman dipakai komersial. Kanvas 1000 x 1000, gambar berada di area 110..890.
 */
const INK = "#241a2b";
const CORAL = "#ff5c5c";
const L = `stroke="${INK}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"`;
const thin = `fill="none" stroke="${INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"`;
const mirror = (s, cx = 500) => `${s}<g transform="translate(${cx * 2} 0) scale(-1 1)">${s}</g>`;
const p = (d, fill, extra = L) => `<path d="${d}" fill="${fill}" ${extra}/>`;
const e = (cx, cy, rx, ry, fill, extra = "") => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;

/** Mata besar mengilap: iris berwarna, pupil, dan dua pantulan cahaya. */
const eye = (x, y, r, iris) => `
  ${e(x, y, r * 0.84, r, INK)}
  ${e(x, y + r * 0.22, r * 0.62, r * 0.66, iris)}
  ${e(x, y + r * 0.02, r * 0.36, r * 0.46, INK)}
  ${e(x - r * 0.26, y - r * 0.42, r * 0.28, r * 0.3, "#fff")}
  ${e(x + r * 0.3, y + r * 0.46, r * 0.14, r * 0.15, "#fff")}`;
const eyes = (dx, y, r, iris) => eye(500 - dx, y, r, iris) + eye(500 + dx, y, r, iris);
const blush = (dx, y, c = "#ff9d9d") => e(500 - dx, y, 34, 19, c, 'opacity=".75"') + e(500 + dx, y, 34, 19, c, 'opacity=".75"');
const catMouth = (y) => `<path d="M464 ${y} q18 24 36 0 q18 24 36 0" ${thin}/>`;

/* 1. Kucing keberuntungan */
const cat = `
  ${p("M640 800 C780 800 800 660 742 640 C700 628 690 690 716 706", "#fff")}
  ${p("M352 590 C300 690 300 850 372 866 L628 866 C700 850 700 690 648 590 Z", "#fff")}
  ${e(500, 760, 88, 92, "#fff3ec")}
  ${mirror(p("M392 868 C356 868 352 806 400 802 C446 800 456 868 430 868 Z", "#fff"))}
  ${p("M352 650 C290 640 262 700 300 730 C330 750 372 726 384 694 Z", "#fff")}
  ${mirror(p("M300 330 C268 220 276 152 300 142 C338 136 410 196 436 246 Z", "#fff"))}
  ${mirror(p("M318 288 C304 232 306 196 314 190 C336 192 372 222 390 246 Z", "#ffb3b3", ""))}
  ${p("M500 208 C672 208 768 306 768 420 C768 540 660 610 500 610 C340 610 232 540 232 420 C232 306 328 208 500 208 Z", "#fff")}
  <path d="M560 214 C610 222 690 262 726 316 C690 352 610 330 560 214 Z" fill="${CORAL}"/>
  <path d="M430 214 C390 222 356 236 326 256 C350 296 420 290 430 214 Z" fill="#4a3a52"/>
  <path d="M500 208 C672 208 768 306 768 420 C768 540 660 610 500 610 C340 610 232 540 232 420 C232 306 328 208 500 208 Z" fill="none" ${L}/>
  ${eyes(118, 432, 56, "#f0a13a")} ${blush(186, 504)}
  ${e(500, 478, 17, 11, CORAL)} ${catMouth(494)}
  <path d="M262 452 h-58 M268 496 l-54 18 M738 496 l-6 0" ${thin}/>
  ${p("M360 600 C440 640 560 640 640 600 L636 640 C560 682 440 682 364 640 Z", CORAL)}
  <circle cx="500" cy="676" r="38" fill="#ffc94d" ${L}/><path d="M466 672 h68 M500 688 v20" ${thin}/>
  ${p("M650 676 C760 670 836 590 834 470 C856 420 820 372 776 384 C728 396 724 440 746 476 C746 540 700 590 636 610 Z", "#fff")}
  <path d="M768 398 q-6 20 2 34 M800 396 q-2 20 2 34" ${thin}/>`;

/* 2. Rubah */
const fox = `
  ${p("M610 850 C820 880 884 700 820 560 C800 516 764 520 768 566 C772 640 690 640 640 700 Z", "#ff8a3c")}
  ${p("M820 560 C800 516 764 520 768 566 C770 600 754 620 730 636 C770 660 820 650 842 634 C840 606 832 584 820 560 Z", "#fff6ea")}
  ${p("M366 590 C310 690 312 850 380 868 L620 868 C688 850 690 690 634 590 Z", "#ff8a3c")}
  <path d="M500 640 C566 640 586 720 570 800 C556 862 444 862 430 800 C414 720 434 640 500 640Z" fill="#fff6ea"/>
  ${mirror(p("M392 870 C352 868 354 800 404 798 C452 800 460 870 430 870 Z", "#4a2c33"))}
  ${mirror(p("M282 350 C214 226 216 134 244 124 C300 124 408 196 436 262 Z", "#ff8a3c"))}
  ${mirror(p("M288 288 C254 214 252 176 262 168 C300 178 356 220 386 256 Z", "#4a2c33", ""))}
  ${p("M500 214 C660 214 762 300 790 420 C742 470 700 610 500 610 C300 610 258 470 210 420 C238 300 340 214 500 214 Z", "#ff8a3c")}
  <path d="M216 422 C300 384 420 400 500 512 C580 400 700 384 784 422 C742 470 700 604 500 604 C300 604 258 470 216 422Z" fill="#fff6ea"/>
  ${p("M500 214 C660 214 762 300 790 420 C742 470 700 610 500 610 C300 610 258 470 210 420 C238 300 340 214 500 214 Z", "none")}
  <path d="M340 440 q46 -52 92 0 M568 440 q46 -52 92 0" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round"/>
  <path d="M500 244 q26 40 0 78 q-26 -38 0 -78Z M446 262 q20 24 8 52 q-22 -22 -8 -52Z M554 262 q-20 24 -8 52 q22 -22 8 -52Z" fill="${CORAL}"/>
  ${blush(196, 494, "#ff8f7a")} ${e(500, 500, 21, 14, INK)} ${catMouth(518)}
  ${p("M368 598 C440 634 560 634 632 598 L640 640 C560 676 440 676 360 640 Z", "#2f8f83")}
  ${p("M590 636 L676 726 L604 744 L560 654 Z", "#2f8f83")}`;

/* 3. Kelinci bulan */
const bunny = `
  <path d="M566 132 C330 128 142 298 142 516 C142 730 316 884 520 884 C668 884 790 808 846 696 C756 748 610 742 520 664 C400 556 420 260 566 132 Z" fill="#ffd66b" ${L}/>
  <path d="M250 420 q-34 70 -14 146 M276 640 q22 58 66 92" fill="none" stroke="#fff1b8" stroke-width="20" stroke-linecap="round"/>
  <circle cx="330" cy="560" r="24" fill="#f2b93e"/><circle cx="410" cy="752" r="32" fill="#f2b93e"/><circle cx="350" cy="410" r="15" fill="#f2b93e"/>
  <g transform="translate(108 56) rotate(4 500 500)">
    ${p("M404 336 C346 226 352 96 404 84 C458 80 480 210 474 320 Z", "#e9e2ff")}
    ${p("M414 296 C382 220 384 140 406 132 C432 132 444 220 442 296 Z", "#ffb7cf", "")}
    ${p("M534 320 C540 214 590 110 640 124 C690 146 660 262 600 344 Z", "#e9e2ff")}
    ${p("M558 302 C566 240 602 162 630 170 C652 184 628 256 588 316 Z", "#ffb7cf", "")}
    ${p("M400 560 C352 640 360 748 414 764 L590 764 C644 748 650 640 602 560 Z", "#e9e2ff")}
    ${e(502, 680, 62, 66, "#faf7ff")}
    ${p("M500 296 C636 296 706 372 706 456 C706 548 620 598 500 598 C380 598 294 548 294 456 C294 372 364 296 500 296 Z", "#e9e2ff")}
    ${eyes(98, 462, 46, "#8b6cf0")} ${blush(156, 518, "#ff9fc0")}
    ${e(500, 500, 13, 9, "#ff7f9f")} <path d="M472 516 q14 18 28 0 q14 18 28 0" ${thin}/>
    ${mirror(p("M404 640 C380 660 384 704 416 706 C446 704 452 660 436 640 Z", "#e9e2ff"))}
    ${mirror(p("M408 768 C372 766 378 716 420 716 C462 718 466 768 436 768 Z", "#e9e2ff"))}
    <path d="M500 604 l-46 -24 v52 Z M500 604 l46 -24 v52 Z" fill="${CORAL}" ${L}/><circle cx="500" cy="606" r="13" fill="${CORAL}" ${L}/>
  </g>
  <path d="M250 208 l13 34 34 13 -34 13 -13 34 -13 -34 -34 -13 34 -13Z" fill="#fff" ${L} />`;

/* 4. Slime gamer */
const slime = `
  ${p("M500 214 C700 214 806 400 830 600 C848 762 794 836 700 830 C660 828 650 866 600 866 C556 866 548 836 500 836 C452 836 444 866 400 866 C350 866 340 828 300 830 C206 836 152 762 170 600 C194 400 300 214 500 214 Z", "#54d6c4")}
  <path d="M262 452 C286 360 340 296 402 268" fill="none" stroke="#c4fff2" stroke-width="30" stroke-linecap="round"/><circle cx="244" cy="524" r="16" fill="#c4fff2"/>
  <path d="M800 640 C806 730 780 792 700 790 C650 790 650 826 600 826 C556 826 548 798 500 798 C452 798 444 826 400 826 C350 826 350 790 300 790 C220 792 194 730 200 640 C170 762 206 836 300 830 C340 828 350 866 400 866 C444 866 452 836 500 836 C548 836 556 866 600 866 C650 866 660 828 700 830 C794 836 830 762 800 640Z" fill="#2ba898"/>
  ${p("M500 214 C700 214 806 400 830 600 C848 762 794 836 700 830 C660 828 650 866 600 866 C556 866 548 836 500 836 C452 836 444 866 400 866 C350 866 340 828 300 830 C206 836 152 762 170 600 C194 400 300 214 500 214 Z", "none")}
  <path d="M208 470 C190 250 340 138 500 138 C660 138 810 250 792 470" fill="none" stroke="${INK}" stroke-width="60" stroke-linecap="round"/>
  <path d="M208 470 C190 250 340 138 500 138 C660 138 810 250 792 470" fill="none" stroke="#fff" stroke-width="34" stroke-linecap="round"/>
  ${mirror(p("M196 420 C250 408 276 440 276 506 C276 572 250 604 196 592 C140 580 132 432 196 420 Z", CORAL))}
  ${mirror(`<circle cx="198" cy="506" r="30" fill="#fff" ${L}/>`)}
  ${eyes(112, 500, 60, "#15756b")} ${blush(192, 580, "#ff8f9a")}
  <path d="M460 566 q40 52 80 0 Z" fill="#8c2c44" ${L}/>
  ${p("M352 668 C400 640 448 662 500 662 C552 662 600 640 648 668 C700 700 720 806 680 822 C640 834 616 772 578 766 L422 766 C384 772 360 834 320 822 C280 806 300 700 352 668 Z", "#fff")}
  <path d="M392 688 v52 M366 714 h52" stroke="${INK}" stroke-width="17" stroke-linecap="round"/>
  <circle cx="612" cy="690" r="13" fill="${CORAL}"/><circle cx="612" cy="738" r="13" fill="#ffc94d"/><circle cx="588" cy="714" r="13" fill="#6c8bff"/><circle cx="636" cy="714" r="13" fill="#54d6c4"/>
  <path d="M478 700 h44" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>`;

/* 5. Ikan koi */
const koi = `
  ${p("M642 634 C742 640 846 716 852 812 C856 862 806 866 772 836 C764 872 716 880 692 848 C640 790 606 716 610 666 Z", "#ffd9d2")}
  <path d="M690 700 q70 40 100 104 M664 724 q30 60 62 92" fill="none" stroke="#ff8f86" stroke-width="13" stroke-linecap="round"/>
  ${p("M632 300 C742 262 826 318 822 392 C818 430 770 420 742 432 C716 446 700 474 664 462 Z", "#ffd9d2")}
  ${p("M330 616 C276 700 292 804 356 830 C396 842 404 794 422 768 C440 742 474 728 462 686 Z", "#ffd9d2")}
  <path d="M700 334 q50 2 78 32 M356 700 q-14 46 4 84" fill="none" stroke="#ff8f86" stroke-width="13" stroke-linecap="round"/>
  ${p("M236 238 C330 116 540 134 650 278 C742 400 744 580 690 678 C660 730 606 730 560 712 C430 664 250 620 176 480 C134 396 180 306 236 238 Z", "#fff")}
  <clipPath id="koi"><path d="M236 238 C330 116 540 134 650 278 C742 400 744 580 690 678 C660 730 606 730 560 712 C430 664 250 620 176 480 C134 396 180 306 236 238 Z"/></clipPath>
  <g clip-path="url(#koi)">
    <path d="M300 130 C400 100 470 170 430 262 C396 330 300 300 262 240 Z" fill="${CORAL}"/>
    <path d="M560 200 C700 260 730 420 640 446 C560 462 540 400 490 370 C450 340 500 200 560 200Z" fill="${CORAL}"/>
    <path d="M560 540 C640 520 760 560 720 680 C680 760 560 720 540 640 C530 590 530 548 560 540Z" fill="${CORAL}"/>
    <circle cx="470" cy="560" r="30" fill="#3a2c40"/><circle cx="700" cy="500" r="26" fill="#3a2c40"/>
    <path d="M430 470 q26 24 52 0 q26 24 52 0 M456 520 q26 24 52 0 q26 24 52 0 M540 480 q26 24 52 0" fill="none" stroke="#e8b9b4" stroke-width="10" stroke-linecap="round"/>
    <path d="M176 480 C250 620 430 664 560 712 L520 780 L120 640Z" fill="#ffe9e4" opacity=".7"/>
  </g>
  ${p("M236 238 C330 116 540 134 650 278 C742 400 744 580 690 678 C660 730 606 730 560 712 C430 664 250 620 176 480 C134 396 180 306 236 238 Z", "none")}
  ${eye(262, 372, 48, CORAL)}${eye(402, 300, 48, CORAL)}
  ${e(238, 446, 28, 17, "#ff9d9d", 'transform="rotate(-28 238 446)"')}${e(478, 334, 28, 17, "#ffc4bd", 'transform="rotate(-28 478 334)"')}
  <path d="M316 402 q28 26 40 -20" ${thin}/>
  <path d="M190 430 q-70 -14 -66 -70 M252 246 q-34 -62 -90 -48" ${thin}/>
  <circle cx="262" cy="668" r="34" fill="#9fe3ff" ${L}/><circle cx="254" cy="658" r="9" fill="#fff"/>`;

/* 6. Gadis oni */
const oni = `
  ${mirror(p("M262 380 C170 400 128 540 176 700 C196 760 232 734 236 700 C250 740 296 740 300 690 L320 440 Z", "#6a4bd8"))}
  ${mirror(p("M352 250 C300 200 288 132 312 112 C352 128 408 176 428 226 Z", "#ffe08a"))}
  <path d="M322 168 l44 -20 M344 210 l52 -28" ${thin}/><path d="M678 168 l-44 -20 M656 210 l-52 -28" ${thin}/>
  ${p("M392 636 C330 676 300 780 316 868 L684 868 C700 780 670 676 608 636 Z", "#fff")}
  ${p("M392 636 L500 760 L608 636 L640 664 L516 868 L484 868 L360 664 Z", CORAL)}
  <path d="M340 868 C340 800 352 760 372 730 M660 868 C660 800 648 760 628 730" ${thin}/>
  ${p("M456 612 h88 v44 q-44 44 -88 0 Z", "#ffd8c2")}
  ${p("M500 196 C690 196 770 320 762 450 C754 590 640 650 500 650 C360 650 246 590 238 450 C230 320 310 196 500 196 Z", "#ffe3d2")}
  ${eyes(116, 484, 62, "#e0415a")} ${blush(190, 560, "#ff9a94")}
  <path d="M322 412 q50 -26 96 -4 M678 412 q-50 -26 -96 -4" ${thin}/>
  <path d="M452 566 q48 50 96 0 Z" fill="#9c2f46" ${L}/><path d="M524 568 l12 22 12 -22Z" fill="#fff"/>
  ${p("M500 180 C300 176 206 312 226 474 C262 452 286 418 296 376 C312 408 340 410 360 398 C392 380 408 340 412 308 C430 356 470 392 520 396 C506 372 502 344 508 316 C540 372 600 404 664 398 C654 384 650 368 652 350 C690 380 722 424 774 474 C794 312 700 176 500 180 Z", "#7c5cf0")}
  <path d="M330 262 q70 -48 150 -44" fill="none" stroke="#b7a4ff" stroke-width="22" stroke-linecap="round"/>
  <g transform="translate(704 292)">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-30" rx="21" ry="26" fill="#ffb3c6" ${L} transform="rotate(${a})"/>`).join("")}<circle r="15" fill="#ffc94d"/></g>`;

const wrap = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">${body}</svg>`;

/** tab: posisi x lubang ring di atas gambar. Warna "back" dipakai untuk cetakan sisi belakang. */
export const ARTWORK = [
  { id: "maneki", svg: wrap(cat), tab: 500, back: CORAL },
  { id: "kitsu", svg: wrap(fox), tab: 500, back: "#ff8a3c" },
  { id: "tsuki", svg: wrap(bunny), tab: 540, back: "#8b6cf0" },
  { id: "pixel", svg: wrap(slime), tab: 500, back: "#2ba898" },
  { id: "koi", svg: wrap(koi), tab: 440, back: "#3a2c40" },
  { id: "oni", svg: wrap(oni), tab: 500, back: "#6a4bd8" },
];
