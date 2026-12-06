/* ພາກທີ 5: ຕຳລາປີ້ນ ແລະ ຕຳລາປີ້ນຂອງຕຳລາໄຕມຸມມິຕິ (ບົດ 17–19) */
M7.ch.push({
n:17, part:5, title:"ຄຸນລັກສະນະຂອງຕຳລາປີ້ນ",
goal:R`ເຂົ້າໃຈເງື່ອນໄຂການມີຕຳລາປີ້ນ, ຊອກຕຳລາປີ້ນ ແລະ ຮູ້ຄວາມສຳພັນລະຫວ່າງເສັ້ນສະແດງຂອງ $f$ ແລະ $f^{-1}$.`,
slides:[
[R`ຕຳລາປີ້ນແມ່ນຫຍັງ?`, R`<p>ຕຳລາ $f$ ເອົາ $x$ ໄປເປັນ $y$. ຕຳລາປີ້ນ $f^{-1}$ ເອົາ $y$ ກັບຄືນມາເປັນ $x$:</p>$$y=f(x)\iff x=f^{-1}(y)$$
<div class="box"><span class="lbl">ເງື່ອນໄຂ</span>$f$ ມີຕຳລາປີ້ນ ກໍຕໍ່ເມື່ອ $f$ ເປັນ <b>ຕຳລາໜຶ່ງຕໍ່ໜຶ່ງ</b>: $x_1\neq x_2\Rightarrow f(x_1)\neq f(x_2)$</div>
<p>ກວດດ້ວຍເສັ້ນຂະໜານແກນ $Ox$: ຕັດເສັ້ນສະແດງບໍ່ເກີນ 1 ເມັດ. ຕຳລາທີ່ເພີ່ມຂຶ້ນ ຫຼື ຫຼຸດລົງຕະຫຼອດ ເປັນໜຶ່ງຕໍ່ໜຶ່ງ.</p>`],
[R`ບາດກ້າວຊອກຕຳລາປີ້ນ`, R`<ol><li>ຂຽນ $y=f(x)$</li><li>ແກ້ຊອກ $x$ ຕາມ $y$</li><li>ສັບປ່ຽນ $x$ ແລະ $y$ → $y=f^{-1}(x)$</li><li>ກຳນົດເຂດກຳນົດ: $D_{f^{-1}}=R_f$</li></ol>`],
[R`ຕົວຢ່າງ: ຕຳລາເສດສ່ວນ`, R`<div class="ex"><span class="lbl" style="display:block">ຕົວຢ່າງ 1: ຈົ່ງຊອກຕຳລາປີ້ນຂອງ $f(x)=\dfrac{2x+1}{x-1},\ x\neq1$</span><b>ບາດກ້າວ 1:</b> ຂຽນ $y=\dfrac{2x+1}{x-1}$<br>
<b>ບາດກ້າວ 2:</b> ແກ້ຊອກ $x$ ຕາມ $y$: &nbsp;$y(x-1)=2x+1$<br>
$xy-y=2x+1$<br>
$xy-2x=y+1$<br>
$x(y-2)=y+1$<br>
$x=\dfrac{y+1}{y-2},\ y\neq2$<br>
<b>ບາດກ້າວ 3:</b> ສັບປ່ຽນ $x$ ແລະ $y$: &nbsp;$y=\dfrac{x+1}{x-2}$, ດັ່ງນັ້ນ $f^{-1}(x)=\dfrac{x+1}{x-2}$<br>
<b>ບາດກ້າວ 4:</b> $R_f=\mathbb{R}\setminus\{2\}$ ($y=2$ ໃຫ້ $2x+1=2x-2$ ເຊິ່ງເປັນໄປບໍ່ໄດ້), ດັ່ງນັ້ນ $D_{f^{-1}}=R_f=\mathbb{R}\setminus\{2\}$<br>
<b>ຄຳຕອບ:</b> $f^{-1}(x)=\dfrac{x+1}{x-2},\ x\neq2$</div>`],
[R`ຕົວຢ່າງ: ຕຳລາທີ່ຕ້ອງຈຳກັດເຂດກຳນົດ`, R`<div class="ex"><span class="lbl" style="display:block">ຕົວຢ່າງ 2: ຈົ່ງຊອກຕຳລາປີ້ນຂອງ $f(x)=x^2,\ x\ge0$</span><b>ບາດກ້າວ 1:</b> ຂຽນ $y=x^2,\ x\ge0$ (ສະນັ້ນ $y\ge0$)<br>
<b>ບາດກ້າວ 2:</b> ແກ້ຊອກ $x$ ຕາມ $y$: &nbsp;$x=\pm\sqrt y$, ແຕ່ $x\ge0$ ຈຶ່ງໄດ້ $x=\sqrt y$<br>
<b>ບາດກ້າວ 3:</b> ສັບປ່ຽນ $x$ ແລະ $y$: &nbsp;$y=\sqrt x$, ດັ່ງນັ້ນ $f^{-1}(x)=\sqrt x$<br>
<b>ບາດກ້າວ 4:</b> $D_{f^{-1}}=R_f=[0,+\infty)$<br>
<b>ຄຳຕອບ:</b> $f^{-1}(x)=\sqrt x,\ x\ge0$ (ຕ້ອງຈຳກັດເຂດ $x\ge0$ ຈຶ່ງເປັນໜຶ່ງຕໍ່ໜຶ່ງ)</div>`],
[R`ຄຸນລັກສະນະຂອງຕຳລາປີ້ນ`, R`<ul><li>$f\left(f^{-1}(x)\right)=x$ ແລະ $f^{-1}\left(f(x)\right)=x$</li><li>$D_{f^{-1}}=R_f,\quad R_{f^{-1}}=D_f$</li><li>$(f^{-1})^{-1}=f$</li><li>ເສັ້ນສະແດງຂອງ $f$ ແລະ $f^{-1}$ <b>ສົມມາດກັນ</b> ທຽບກັບເສັ້ນ $y=x$</li></ul>
<svg viewBox="0 0 220 160" width="220" style="max-width:100%" role="img" aria-label="ເສັ້ນສະແດງ e^x ແລະ ln x ສົມມາດຜ່ານ y=x"><g stroke="currentColor" stroke-width="1" fill="none"><line x1="10" y1="120" x2="210" y2="120"/><line x1="70" y1="155" x2="70" y2="5"/><line x1="20" y1="155" x2="200" y2="5" stroke-dasharray="4 3" opacity=".6"/></g><path d="M10 117 C 50 110, 70 100, 90 80 S 115 20, 120 5" style="stroke:var(--blue)" fill="none" stroke-width="2"/><path d="M73 155 C 80 110, 90 100, 110 80 S 170 50, 205 45" style="stroke:var(--red)" fill="none" stroke-width="2"/><g font-size="11" fill="currentColor"><text x="124" y="16">y = eˣ</text><text x="168" y="40">y = ln x</text><text x="186" y="22">y = x</text></g></svg>`],
[R`ຊອກຕຳລາປີ້ນຈາກ $g(ax+b)$`, R`<div class="ex"><span class="lbl" style="display:block">ຕົວຢ່າງ: ໃຫ້ $g(3x+2)=x-1$, ຈົ່ງຊອກ $g^{-1}(x)$</span><b>ຂັ້ນທີ 1: ຊອກ $g(x)$ ກ່ອນ</b> &nbsp; ວາງ $t=3x+2$<br>
$3x=t-2\ \Rightarrow\ x=\dfrac{t-2}{3}$<br>
ແທນໃສ່: $g(t)=\dfrac{t-2}{3}-1=\dfrac{t-2}{3}-\dfrac{3}{3}=\dfrac{t-5}{3}$<br>
ດັ່ງນັ້ນ $g(x)=\dfrac{x-5}{3}$<br>
<b>ຂັ້ນທີ 2: ຊອກ $g^{-1}(x)$ ຕາມ 4 ບາດກ້າວ</b><br>
<b>ບາດກ້າວ 1:</b> ຂຽນ $y=\dfrac{x-5}{3}$<br>
<b>ບາດກ້າວ 2:</b> ແກ້ຊອກ $x$ ຕາມ $y$: &nbsp;$3y=x-5\ \Rightarrow\ x=3y+5$<br>
<b>ບາດກ້າວ 3:</b> ສັບປ່ຽນ $x$ ແລະ $y$: &nbsp;$y=3x+5$, ດັ່ງນັ້ນ $g^{-1}(x)=3x+5$<br>
<b>ບາດກ້າວ 4:</b> $R_g=\mathbb{R}$, ດັ່ງນັ້ນ $D_{g^{-1}}=\mathbb{R}$<br>
<b>ກວດຄືນ:</b> $g\left(g^{-1}(x)\right)=\dfrac{(3x+5)-5}{3}=x$ ✓<br>
<b>ຄຳຕອບ:</b> $g^{-1}(x)=3x+5$</div>
<div class="box green"><span class="lbl">ຄູ່ຕຳລາປີ້ນທີ່ຄວນຈື່</span>$e^x\leftrightarrow\ln x$ · $\ a^x\leftrightarrow\log_ax$ · $\ x^3\leftrightarrow\sqrt[3]x$</div>`],
[R`ສະຫຼຸບບົດ`, R`<ul><li>$f$ ມີຕຳລາປີ້ນ $\iff$ $f$ ໜຶ່ງຕໍ່ໜຶ່ງ</li><li>ຊອກ: ແກ້ $x$ ຕາມ $y$ ແລ້ວສັບປ່ຽນ</li><li>$f(f^{-1}(x))=x$; ເຂດກຳນົດ ↔ ເຂດຄ່າ</li><li>ເສັ້ນສະແດງສົມມາດຜ່ານ $y=x$</li></ul>`],
[R`ຕົວຢ່າງ: ຊອກຄ່າຂອງຕຳລາປີ້ນ`, R`<div class="ex"><span class="lbl" style="display:block">ຕົວຢ່າງ: ໃຫ້ $f(x)=3x-2$, ຈົ່ງຊອກ $f^{-1}(7)$</span><b>ບາດກ້າວ 1:</b> ຂຽນ $y=3x-2$<br>
<b>ບາດກ້າວ 2:</b> ແກ້ຊອກ $x$ ຕາມ $y$: &nbsp;$3x=y+2\ \Rightarrow\ x=\dfrac{y+2}{3}$<br>
<b>ບາດກ້າວ 3:</b> ສັບປ່ຽນ $x$ ແລະ $y$: &nbsp;$y=\dfrac{x+2}{3}$, ດັ່ງນັ້ນ $f^{-1}(x)=\dfrac{x+2}{3}$<br>
<b>ບາດກ້າວ 4:</b> $R_f=\mathbb{R}$, ດັ່ງນັ້ນ $D_{f^{-1}}=\mathbb{R}$<br>
ແທນ $x=7$: &nbsp;$f^{-1}(7)=\dfrac{7+2}{3}=\dfrac{9}{3}=3$<br>
<b>ກວດຄືນ:</b> $f(3)=3(3)-2=7$ ✓<br>
<b>ຄຳຕອບ:</b> $f^{-1}(7)=3$</div>`]
],
ex:[
[R`ຈົ່ງຊອກຕຳລາປີ້ນຂອງ $f(x)=5x-7$.`, R`$f^{-1}(x)=\frac{x+7}5$.`],
[R`ຈົ່ງຊອກຕຳລາປີ້ນຂອງ $f(x)=x^3+1$.`, R`$f^{-1}(x)=\sqrt[3]{x-1}$.`],
[R`ຈົ່ງຊອກຕຳລາປີ້ນຂອງ $f(x)=\dfrac{3x-2}{x+4}$.`, R`$y(x+4)=3x-2\Rightarrow x(y-3)=-4y-2\Rightarrow f^{-1}(x)=\frac{-4x-2}{x-3}=\frac{4x+2}{3-x},\ x\neq3$.`],
[R`ໃຫ້ $h(x+3)=6x-1$. ຈົ່ງຊອກ $h^{-1}(x)$.`, R`$h(t)=6(t-3)-1=6t-19$ → $h^{-1}(x)=\frac{x+19}6$.`],
[R`ຈົ່ງຊອກຕຳລາປີ້ນຂອງ $f(x)=2^{x-1}$ ແລະ ເຂດກຳນົດຂອງມັນ.`, R`$x-1=\log_2y$ → $f^{-1}(x)=1+\log_2x,\ x\gt0$.`],
[R`ໃຫ້ $f(x)=2x+3$. ຈົ່ງກວດວ່າ $f(f^{-1}(x))=x$.`, R`$f\left(\frac{x-3}2\right)=2\cdot\frac{x-3}2+3=x$ ✓.`]
],
hw:[
[R`ຈົ່ງຊອກຕຳລາປີ້ນຂອງ $f(x)=\dfrac{x+2}{2x-1}$.`, R`$f^{-1}(x)=\frac{x+2}{2x-1}$ (ຕຳລານີ້ເປັນຕຳລາປີ້ນຂອງຕົວມັນເອງ).`],
[R`ຈົ່ງຊອກຕຳລາປີ້ນຂອງ $f(x)=\sqrt{x-2},\ x\ge2$.`, R`$f^{-1}(x)=x^2+2,\ x\ge0$.`],
[R`ຈົ່ງຊອກຕຳລາປີ້ນຂອງ $f(x)=\ln(x+1)$.`, R`$f^{-1}(x)=e^x-1$.`],
[R`ໃຫ້ $g(3x+2)=x-1$. ຈົ່ງຊອກ $g^{-1}(4)$.`, R`$g^{-1}(x)=3x+5$ → $g^{-1}(4)=17$.`],
[R`ໃຫ້ $h(2x-1)=3x$. ຈົ່ງຊອກ $h^{-1}(x)$.`, R`$h(t)=\frac{3(t+1)}2$ → $h^{-1}(x)=\frac{2x}3-1$.`],
[R`ຕຳລາ $f(x)=x^2$ ($x\in\mathbb{R}$) ມີຕຳລາປີ້ນບໍ? ຖ້າບໍ່ມີ ຈະຈຳກັດເຂດກຳນົດແນວໃດ?`, R`ບໍ່ມີ ($f(-1)=f(1)$). ຈຳກັດເປັນ $x\ge0$ → $f^{-1}(x)=\sqrt x$, ຫຼື $x\le0$ → $-\sqrt x$.`]
],
quiz:[
[R`ຕຳລາປີ້ນຂອງ $f(x)=5x-7$:`, [R`$\frac{x-7}5$`,R`$\frac{x+7}5$`,R`$5x+7$`,R`$\frac15x-7$`],1,""],
[R`ຕຳລາມີຕຳລາປີ້ນເມື່ອມັນ:`, ["ເປັນພະຫຸພົດ","ໜຶ່ງຕໍ່ໜຶ່ງ","ຕໍ່ເນື່ອງ","ເປັນຕຳລາຄູ່"],1,""],
[R`ເສັ້ນສະແດງ $f$ ແລະ $f^{-1}$ ສົມມາດທຽບກັບ:`, [R`ແກນ $Ox$`,R`ແກນ $Oy$`,R`ເສັ້ນ $y=x$`,R`ເມັດ $O$`],2,""],
[R`ຕຳລາປີ້ນຂອງ $f(x)=2x+3$:`, [R`$\frac{x-3}2$`,R`$\frac{x+3}2$`,R`$2x-3$`,R`$\frac1{2x+3}$`],0,""],
[R`$f^{-1}$ ຂອງ $f(x)=e^x$:`, [R`$e^{-x}$`,R`$\ln x$`,R`$\frac1{e^x}$`,R`$\log x$`],1,""],
[R`ຖ້າ $f(2)=5$ ແລ້ວ $f^{-1}(5)$:`, ["5","2",R`$\frac15$`,R`$\frac12$`],1,""],
[R`ເຂດກຳນົດຂອງ $f^{-1}$ ເທົ່າກັບ:`, [R`ເຂດກຳນົດຂອງ $f$`,R`ເຂດຄ່າຂອງ $f$`,R`$\mathbb{R}$`,"ບໍ່ມີ"],1,""],
[R`ຕຳລາປີ້ນຂອງ $f(x)=\frac{2x+1}{x-1}$:`, [R`$\frac{x+1}{x-2}$`,R`$\frac{x-1}{2x+1}$`,R`$\frac{x-2}{x+1}$`,R`$\frac{2x-1}{x+1}$`],0,""]
]});

M7.ch.push({
n:18, part:5, title:"ຕຳລາປີ້ນຂອງຕຳລາຊິນ ແລະ ໂກຊິນ",
goal:R`ກຳໄດ້ນິຍາມ, ເຂດກຳນົດ, ເຂດຄ່າ ແລະ ຄຸນລັກສະນະຂອງ $\arcsin x$ ແລະ $\arccos x$ ແລະ ຄິດໄລ່ສຳນວນທີ່ກ່ຽວຂ້ອງ.`,
slides:[
[R`ຈຳກັດເຂດເພື່ອໃຫ້ມີຕຳລາປີ້ນ`, R`<p>$\sin x$ ແລະ $\cos x$ ບໍ່ແມ່ນໜຶ່ງຕໍ່ໜຶ່ງເທິງ $\mathbb{R}$ (ວົນຄືນ). ຈຶ່ງຈຳກັດເຂດ:</p>
<div class="cols"><div class="box"><span class="lbl">ຊິນ</span>$\sin x$ ເທິງ $\left[-\frac\pi2;\frac\pi2\right]$ → ໜຶ່ງຕໍ່ໜຶ່ງ</div><div class="box green"><span class="lbl">ໂກຊິນ</span>$\cos x$ ເທິງ $[0;\pi]$ → ໜຶ່ງຕໍ່ໜຶ່ງ</div></div>`],
[R`ຕຳລາ arcsin`, R`<div class="box"><span class="lbl">ນິຍາມ</span>$y=\arcsin x\iff\sin y=x$ ແລະ $-\frac\pi2\le y\le\frac\pi2$</div>
<p>ເຂດກຳນົດ: $[-1;1]$ · ເຂດຄ່າ: $\left[-\frac\pi2;\frac\pi2\right]$ · ເປັນຕຳລາຄີກ: $\arcsin(-x)=-\arcsin x$</p>`],
[R`ຕົວຢ່າງ: ຄິດໄລ່ຄ່າຂອງ arcsin`, R`<div class="ex"><span class="lbl" style="display:block">ຕົວຢ່າງ: ຈົ່ງຄິດໄລ່ $\arcsin\dfrac{1}{2}$, $\ \arcsin1$, $\ \arcsin\left(-\dfrac{\sqrt2}{2}\right)$</span><b>ຫຼັກການ:</b> $y=\arcsin\class{k-x}{x}\iff\sin y=\class{k-x}{x}$ ແລະ $\class{k-r}{-\dfrac{\pi}{2}\le y\le\dfrac{\pi}{2}}$<span class="sinfo" data-hl="x:c1,r:ok" data-note="ປ່ຽນ $\arcsin$ ເປັນ $\sin$: <b style='color:#f76707'>ຄ່າ $x$</b> ກາຍເປັນຄ່າຂອງ $\sin y$, ແລະ <b style='color:#37b24d'>$y$ ຕ້ອງຢູ່ໃນເຂດຄ່າ</b>"></span><br>
<b>1)</b> ໃຫ້ $y=\arcsin\class{k-a1}{\dfrac{1}{2}}$, ສະນັ້ນ $\sin y=\class{k-a1}{\dfrac{1}{2}}$ ແລະ $\class{k-r}{-\dfrac{\pi}{2}\le y\le\dfrac{\pi}{2}}$<span class="sinfo" data-hl="a1:c1,r:ok" data-note="<b style='color:#f76707'>$\dfrac{1}{2}$</b> ຍ້າຍມາເປັນຄ່າຂອງ $\sin y$"></span><br>
ມຸມໃນເຂດນີ້ທີ່ $\sin=\dfrac{1}{2}$ ແມ່ນ $\class{k-b1}{\dfrac{\pi}{6}}$, ດັ່ງນັ້ນ $\arcsin\dfrac{1}{2}=\class{k-b1}{\dfrac{\pi}{6}}$<span class="sinfo" data-hl="b1:c2,r:ok" data-note="$\sin\dfrac{\pi}{6}=\dfrac{1}{2}$ ແລະ <b style='color:#37b24d'>$\dfrac{\pi}{6}$ ຢູ່ໃນ $\left[-\dfrac{\pi}{2};\dfrac{\pi}{2}\right]$</b>"></span><br>
<b>2)</b> ໃຫ້ $y=\arcsin\class{k-a2}{1}$, ສະນັ້ນ $\sin y=\class{k-a2}{1}$ ແລະ $\class{k-r}{-\dfrac{\pi}{2}\le y\le\dfrac{\pi}{2}}$<span class="sinfo" data-hl="a2:c1,r:ok" data-note="<b style='color:#f76707'>$1$</b> ຍ້າຍມາເປັນຄ່າຂອງ $\sin y$"></span><br>
ມຸມທີ່ $\sin=1$ ແມ່ນ $\class{k-b2}{\dfrac{\pi}{2}}$, ດັ່ງນັ້ນ $\arcsin1=\class{k-b2}{\dfrac{\pi}{2}}$<span class="sinfo" data-hl="b2:c2,r:ok" data-note="$\sin\dfrac{\pi}{2}=1$ ແລະ <b style='color:#37b24d'>$\dfrac{\pi}{2}$ ຢູ່ໃນເຂດຄ່າ</b> (ຢູ່ຂອບ)"></span><br>
<b>3)</b> ໃຫ້ $y=\arcsin\class{k-a3}{\left(-\dfrac{\sqrt2}{2}\right)}$, ສະນັ້ນ $\sin y=\class{k-a3}{-\dfrac{\sqrt2}{2}}$ ແລະ $\class{k-r}{-\dfrac{\pi}{2}\le y\le\dfrac{\pi}{2}}$<span class="sinfo" data-hl="a3:c1,r:ok" data-note="<b style='color:#f76707'>$-\dfrac{\sqrt2}{2}$</b> ຍ້າຍມາເປັນຄ່າຂອງ $\sin y$; ຄ່າລົບ ສະນັ້ນມຸມຢູ່ເບື້ອງລົບ"></span><br>
$\sin\left(-\dfrac{\pi}{4}\right)=-\dfrac{\sqrt2}{2}$, ດັ່ງນັ້ນ $\arcsin\left(-\dfrac{\sqrt2}{2}\right)=\class{k-b3}{-\dfrac{\pi}{4}}$<span class="sinfo" data-hl="b3:c2,r:ok" data-note="ຫຼື ໃຊ້ຕຳລາຄີກ: $\arcsin\left(-\dfrac{\sqrt2}{2}\right)=-\arcsin\dfrac{\sqrt2}{2}=-\dfrac{\pi}{4}$"></span></div>`],
[R`ຕຳລາ arccos`, R`<div class="box green"><span class="lbl">ນິຍາມ</span>$y=\arccos x\iff\cos y=x$ ແລະ $0\le y\le\pi$</div>
<p>ເຂດກຳນົດ: $[-1;1]$ · ເຂດຄ່າ: $[0;\pi]$ · $\arccos(-x)=\pi-\arccos x$</p>`],
[R`ຕົວຢ່າງ: ຄິດໄລ່ຄ່າຂອງ arccos`, R`<div class="ex"><span class="lbl" style="display:block">ຕົວຢ່າງ: ຈົ່ງຄິດໄລ່ $\arccos\dfrac{1}{2}$, $\ \arccos0$, $\ \arccos\left(-\dfrac{1}{2}\right)$, $\ \arccos(-1)$</span><b>ຫຼັກການ:</b> $y=\arccos\class{k-x}{x}\iff\cos y=\class{k-x}{x}$ ແລະ $\class{k-r}{0\le y\le\pi}$<span class="sinfo" data-hl="x:c1,r:ok" data-note="ປ່ຽນ $\arccos$ ເປັນ $\cos$: <b style='color:#f76707'>ຄ່າ $x$</b> ກາຍເປັນຄ່າຂອງ $\cos y$, ແລະ <b style='color:#37b24d'>$y$ ຕ້ອງຢູ່ໃນ $[0;\pi]$</b>"></span><br>
<b>1)</b> $\cos y=\class{k-a1}{\dfrac{1}{2}}$, $\class{k-r}{0\le y\le\pi}$: &nbsp;$\cos\dfrac{\pi}{3}=\dfrac{1}{2}$, ດັ່ງນັ້ນ $\arccos\dfrac{1}{2}=\class{k-b1}{\dfrac{\pi}{3}}$<span class="sinfo" data-hl="a1:c1,b1:c2,r:ok" data-note="<b style='color:#f76707'>$\dfrac{1}{2}$</b> ເປັນຄ່າຂອງ $\cos y$; <b style='color:#845ef7'>$\dfrac{\pi}{3}$</b> ຢູ່ໃນ $[0;\pi]$"></span><br>
<b>2)</b> $\cos y=\class{k-a2}{0}$, $\class{k-r}{0\le y\le\pi}$: &nbsp;$\cos\dfrac{\pi}{2}=0$, ດັ່ງນັ້ນ $\arccos0=\class{k-b2}{\dfrac{\pi}{2}}$<span class="sinfo" data-hl="a2:c1,b2:c2,r:ok" data-note="ມຸມໃນ $[0;\pi]$ ທີ່ $\cos=0$ ມີມຸມດຽວ ຄື <b style='color:#845ef7'>$\dfrac{\pi}{2}$</b>"></span><br>
<b>3)</b> $\cos y=\class{k-a3}{-\dfrac{1}{2}}$, $\class{k-r}{0\le y\le\pi}$: ຄ່າລົບ ສະນັ້ນມຸມຢູ່ໃນ $\left(\dfrac{\pi}{2};\pi\right]$<span class="sinfo" data-hl="a3:c1,r:ok" data-note="$\cos$ ລົບ ໃນ $[0;\pi]$ ເມື່ອມຸມໃຫຍ່ກວ່າ $\dfrac{\pi}{2}$"></span><br>
ໃຊ້ $\arccos(-x)=\pi-\arccos x$: &nbsp;$\arccos\left(-\dfrac{1}{2}\right)=\pi-\class{k-b1}{\dfrac{\pi}{3}}=\class{k-b3}{\dfrac{2\pi}{3}}$<span class="sinfo" data-hl="b1:c1,b3:c2" data-note="<b style='color:#f76707'>$\arccos\dfrac{1}{2}=\dfrac{\pi}{3}$</b> ມາຈາກຂໍ້ 1; ກວດ: $\cos\dfrac{2\pi}{3}=-\dfrac{1}{2}$ ✓"></span><br>
<b>4)</b> $\cos y=\class{k-a4}{-1}$, $\class{k-r}{0\le y\le\pi}$: &nbsp;$\cos\pi=-1$, ດັ່ງນັ້ນ $\arccos(-1)=\class{k-b4}{\pi}$<span class="sinfo" data-hl="a4:c1,b4:c2,r:ok" data-note="<b style='color:#845ef7'>$\pi$</b> ຢູ່ຂອບຂອງເຂດຄ່າ $[0;\pi]$"></span></div>`],
[R`ຄຸນລັກສະນະສຳຄັນ`, R`<ul><li>$\sin(\arcsin x)=x,\ \cos(\arccos x)=x$ ສຳລັບ $x\in[-1;1]$</li><li>$\arcsin(\sin x)=x$ ສະເພາະ $x\in\left[-\frac\pi2;\frac\pi2\right]$</li><li>$\arccos(\cos x)=x$ ສະເພາະ $x\in[0;\pi]$</li><li>$\arcsin x+\arccos x=\dfrac\pi2$</li><li>$\cos(\arcsin x)=\sqrt{1-x^2},\quad\sin(\arccos x)=\sqrt{1-x^2}$</li></ul>`],
[R`ຕົວຢ່າງການຄິດໄລ່ 1: $\sin\left(\arccos\frac35\right)$`, R`<div class="ex"><span class="lbl" style="display:block">ຕົວຢ່າງ 1: ຈົ່ງຄິດໄລ່ $\sin\left(\arccos\dfrac{3}{5}\right)$</span>ໃຫ້ $\alpha=\arccos\class{k-c}{\dfrac{3}{5}}$, ສະນັ້ນ $\cos\alpha=\class{k-c}{\dfrac{3}{5}}$ ແລະ $\class{k-r}{0\le\alpha\le\pi}$<span class="sinfo" data-hl="c:c1,r:ok" data-note="ຕັ້ງຊື່ມຸມ $\alpha$ ແລ້ວປ່ຽນ $\arccos$ ເປັນ $\cos$: <b style='color:#f76707'>$\cos\alpha=\dfrac{3}{5}$</b>"></span><br>
ເນື່ອງຈາກ $\class{k-r}{0\le\alpha\le\pi}$, ສະນັ້ນ $\sin\alpha\ge0$<span class="sinfo" data-hl="r:ok" data-note="<b style='color:#37b24d'>ໃນ $[0;\pi]$ ຄ່າ $\sin$ ບໍ່ລົບ</b>, ຈຶ່ງເອົາຮາກບວກ"></span><br>
$\sin^2\alpha=1-\cos^2\alpha=1-\left(\class{k-c}{\dfrac{3}{5}}\right)^2=1-\dfrac{9}{25}=\dfrac{16}{25}$<span class="sinfo" data-hl="c:c1" data-note="ໃຊ້ $\sin^2\alpha+\cos^2\alpha=1$ ແລະ ແທນ <b style='color:#f76707'>$\cos\alpha=\dfrac{3}{5}$</b>"></span><br>
$\sin\alpha=\sqrt{\dfrac{16}{25}}=\class{k-s}{\dfrac{4}{5}}$<span class="sinfo" data-hl="s:c2" data-note="ເອົາຮາກບວກ ເພາະ $\sin\alpha\ge0$"></span><br>
<b>ຄຳຕອບ:</b> $\sin\left(\arccos\dfrac{3}{5}\right)=\class{k-s}{\dfrac{4}{5}}$<span class="sinfo" data-hl="s:c2" data-note="$\sin\left(\arccos\dfrac{3}{5}\right)$ ກໍຄື $\sin\alpha$"></span></div>`],
[R`ຕົວຢ່າງການຄິດໄລ່ 2: $\arcsin\left(\sin\frac{5\pi}6\right)$`, R`<div class="ex"><span class="lbl" style="display:block">ຕົວຢ່າງ 2: ຈົ່ງຄິດໄລ່ $\arcsin\left(\sin\dfrac{5\pi}{6}\right)$</span>ຄິດໄລ່ຂ້າງໃນກ່ອນ: $\sin\class{k-a}{\dfrac{5\pi}{6}}=\sin\left(\pi-\dfrac{\pi}{6}\right)=\sin\dfrac{\pi}{6}=\class{k-h}{\dfrac{1}{2}}$<span class="sinfo" data-hl="a:c1,h:c2" data-note="ໃຊ້ $\sin(\pi-x)=\sin x$: <b style='color:#f76707'>$\dfrac{5\pi}{6}$</b> ໃຫ້ຄ່າ $\sin$ ເທົ່າກັບ <b style='color:#845ef7'>$\dfrac{1}{2}$</b>"></span><br>
ສະນັ້ນ $\arcsin\left(\sin\dfrac{5\pi}{6}\right)=\arcsin\class{k-h}{\dfrac{1}{2}}$<span class="sinfo" data-hl="h:c2" data-note="ແທນຄ່າຂ້າງໃນດ້ວຍ <b style='color:#845ef7'>$\dfrac{1}{2}$</b>"></span><br>
ມຸມໃນ $\class{k-r}{\left[-\dfrac{\pi}{2};\dfrac{\pi}{2}\right]}$ ທີ່ $\sin=\dfrac{1}{2}$ ແມ່ນ $\class{k-ans}{\dfrac{\pi}{6}}$<span class="sinfo" data-hl="r:ok,ans:ok" data-note="ຄຳຕອບຂອງ $\arcsin$ ຕ້ອງຢູ່ໃນ <b style='color:#37b24d'>ເຂດຄ່າ $\left[-\dfrac{\pi}{2};\dfrac{\pi}{2}\right]$</b>"></span><br>
<b>ຄຳຕອບ:</b> $\arcsin\left(\sin\dfrac{5\pi}{6}\right)=\class{k-ans}{\dfrac{\pi}{6}}$, ບໍ່ແມ່ນ $\class{k-a}{\dfrac{5\pi}{6}}$ ເພາະ $\dfrac{5\pi}{6}\notin\left[-\dfrac{\pi}{2};\dfrac{\pi}{2}\right]$<span class="sinfo" data-hl="a:c1,ans:ok" data-note="ລະວັງ: $\arcsin(\sin x)=x$ ສະເພາະເມື່ອ $x$ ຢູ່ໃນ $\left[-\dfrac{\pi}{2};\dfrac{\pi}{2}\right]$"></span></div>`],
[R`ຕົວຢ່າງການຄິດໄລ່ 3: $\cos\left(2\arcsin\frac13\right)$`, R`<div class="ex"><span class="lbl" style="display:block">ຕົວຢ່າງ 3: ຈົ່ງຄິດໄລ່ $\cos\left(2\arcsin\dfrac{1}{3}\right)$</span>ໃຫ້ $\alpha=\arcsin\class{k-s}{\dfrac{1}{3}}$, ສະນັ້ນ $\sin\alpha=\class{k-s}{\dfrac{1}{3}}$<span class="sinfo" data-hl="s:c1" data-note="ຕັ້ງຊື່ມຸມ $\alpha$: <b style='color:#f76707'>$\sin\alpha=\dfrac{1}{3}$</b>, ແລະ ຕ້ອງຊອກ $\cos2\alpha$"></span><br>
ສູດມຸມສອງເທົ່າ: $\cos2\alpha=1-2\class{k-q}{\sin^2\alpha}$<span class="sinfo" data-hl="q:c2" data-note="ເລືອກສູດທີ່ມີ <b style='color:#845ef7'>$\sin^2\alpha$</b> ເພາະຮູ້ $\sin\alpha$ ແລ້ວ"></span><br>
$\cos2\alpha=1-2\class{k-q}{\left(\class{k-s}{\dfrac{1}{3}}\right)^2}=1-2\cdot\dfrac{1}{9}$<span class="sinfo" data-hl="q:c2,s:c1" data-note="ແທນ <b style='color:#f76707'>$\sin\alpha=\dfrac{1}{3}$</b> ໃສ່ <b style='color:#845ef7'>$\sin^2\alpha$</b>"></span><br>
$=1-\dfrac{2}{9}=\dfrac{7}{9}$<br>
<b>ຄຳຕອບ:</b> $\cos\left(2\arcsin\dfrac{1}{3}\right)=\class{k-ans}{\dfrac{7}{9}}$<span class="sinfo" data-hl="ans:ok" data-note="$\cos\left(2\arcsin\dfrac{1}{3}\right)$ ກໍຄື $\cos2\alpha$"></span></div>`],
[R`ສະຫຼຸບບົດ`, R`<div class="tbl"><table><tr><th></th><th>ເຂດກຳນົດ</th><th>ເຂດຄ່າ</th></tr><tr><td>$\arcsin x$</td><td>$[-1;1]$</td><td>$[-\frac\pi2;\frac\pi2]$</td></tr><tr><td>$\arccos x$</td><td>$[-1;1]$</td><td>$[0;\pi]$</td></tr></table></div><ul><li>$\arcsin x+\arccos x=\frac\pi2$</li><li>ລະວັງເຂດຄ່າເມື່ອຄິດໄລ່ $\arcsin(\sin x)$</li></ul>`]
],
ex:[
[R`ຈົ່ງຄິດໄລ່ $\arcsin\frac{\sqrt3}2,\ \arccos\frac{\sqrt2}2,\ \arcsin(-1)$.`, R`$\frac\pi3,\ \frac\pi4,\ -\frac\pi2$.`],
[R`ຈົ່ງຄິດໄລ່ $\arccos\left(-\frac{\sqrt3}2\right)$.`, R`$\pi-\frac\pi6=\frac{5\pi}6$.`],
[R`ຈົ່ງຄິດໄລ່ $\cos\left(\arcsin\frac13\right)$.`, R`$\sqrt{1-\frac19}=\frac{2\sqrt2}3$.`],
[R`ຈົ່ງຄິດໄລ່ $\arccos\left(\cos\frac{7\pi}6\right)$.`, R`$\cos\frac{7\pi}6=-\frac{\sqrt3}2$ → $\arccos(-\frac{\sqrt3}2)=\frac{5\pi}6$.`],
[R`ຈົ່ງຄິດໄລ່ $\arcsin\frac25+\arccos\frac25$.`, R`$\frac\pi2$.`],
[R`ຈົ່ງຄິດໄລ່ $\sin\left(\arcsin\frac35+\arccos\frac5{13}\right)$.`, R`$\sin a=\frac35,\cos a=\frac45;\ \cos b=\frac5{13},\sin b=\frac{12}{13}$. $\sin(a+b)=\frac35\cdot\frac5{13}+\frac45\cdot\frac{12}{13}=\frac{63}{65}$.`]
],
hw:[
[R`ຈົ່ງຄິດໄລ່ $\arcsin0+\arccos0+\arccos1$.`, R`$0+\frac\pi2+0=\frac\pi2$.`],
[R`ຈົ່ງຊອກເຂດກຳນົດຂອງ $f(x)=\arcsin(2x-1)$.`, R`$-1\le2x-1\le1\Rightarrow0\le x\le1$.`],
[R`ຈົ່ງຄິດໄລ່ $\tan\left(\arccos\frac45\right)$.`, R`$\cos=\frac45,\ \sin=\frac35$ → $\tan=\frac34$.`],
[R`ຈົ່ງຄິດໄລ່ $\sin\left(2\arccos\frac35\right)$.`, R`$2\cdot\frac45\cdot\frac35=\frac{24}{25}$.`],
[R`ຈົ່ງແກ້ $\arcsin x=\frac\pi3$ ແລະ $\arccos x=\frac{3\pi}4$.`, R`$x=\frac{\sqrt3}2$; $\ x=-\frac{\sqrt2}2$.`],
[R`ຈົ່ງຄິດໄລ່ $\arcsin\left(\sin\frac{2\pi}3\right)$.`, R`$\sin\frac{2\pi}3=\frac{\sqrt3}2$ → $\frac\pi3$.`]
],
quiz:[
[R`ເຂດກຳນົດຂອງ $\arcsin x$:`, [R`$\mathbb{R}$`,R`$[-1;1]$`,R`$[0;\pi]$`,R`$[-\frac\pi2;\frac\pi2]$`],1,""],
[R`ເຂດຄ່າຂອງ $\arccos x$:`, [R`$[-1;1]$`,R`$[0;\pi]$`,R`$[-\frac\pi2;\frac\pi2]$`,R`$(0;\pi)$`],1,""],
[R`$\arcsin\frac12$`, [R`$\frac\pi3$`,R`$\frac\pi6$`,R`$\frac{5\pi}6$`,R`$\frac\pi4$`],1,""],
[R`$\arccos\left(-\frac12\right)$`, [R`$-\frac\pi3$`,R`$\frac\pi3$`,R`$\frac{2\pi}3$`,R`$\frac{4\pi}3$`],2,""],
[R`$\arcsin x+\arccos x=$`, ["0",R`$\pi$`,R`$\frac\pi2$`,"1"],2,""],
[R`$\sin\left(\arccos\frac35\right)$`, [R`$\frac35$`,R`$\frac45$`,R`$\frac34$`,R`$-\frac45$`],1,""],
[R`$\arcsin\left(\sin\frac{5\pi}6\right)$`, [R`$\frac{5\pi}6$`,R`$\frac\pi6$`,R`$-\frac\pi6$`,R`$\frac\pi3$`],1,""],
[R`$\arcsin(-x)=$`, [R`$\arcsin x$`,R`$-\arcsin x$`,R`$\pi-\arcsin x$`,R`$\frac\pi2-\arcsin x$`],1,""]
]});

M7.ch.push({
n:19, part:5, title:"ຕຳລາປີ້ນຂອງຕຳລາຕັງ ແລະ ໂກຕັງ",
goal:R`ກຳໄດ້ນິຍາມ ແລະ ຄຸນລັກສະນະຂອງ $\arctan x$ ແລະ $\operatorname{arccot}x$ ແລະ ຄິດໄລ່ສຳນວນທີ່ກ່ຽວຂ້ອງ.`,
slides:[
[R`ຕຳລາ arctan`, R`<p>ຈຳກັດ $\tan x$ ເທິງ $\left(-\frac\pi2;\frac\pi2\right)$:</p><div class="box"><span class="lbl">ນິຍາມ</span>$y=\arctan x\iff\tan y=x$ ແລະ $-\frac\pi2\lt y\lt\frac\pi2$</div>
<p>ເຂດກຳນົດ: $\mathbb{R}$ · ເຂດຄ່າ: $\left(-\frac\pi2;\frac\pi2\right)$ · ຕຳລາຄີກ · ເສັ້ນເຂົ້າໃກ້ $y=\pm\frac\pi2$</p>
<div class="ex"><span class="lbl">ຕົວຢ່າງ</span>$\arctan1=\frac\pi4$ · $\arctan\sqrt3=\frac\pi3$ · $\arctan(-\sqrt3)=-\frac\pi3$ · $\arctan0=0$</div>`],
[R`ຕຳລາ arccot`, R`<p>ຈຳກັດ $\cot x$ ເທິງ $(0;\pi)$:</p><div class="box green"><span class="lbl">ນິຍາມ</span>$y=\operatorname{arccot}x\iff\cot y=x$ ແລະ $0\lt y\lt\pi$</div>
<p>ເຂດກຳນົດ: $\mathbb{R}$ · ເຂດຄ່າ: $(0;\pi)$ · $\operatorname{arccot}(-x)=\pi-\operatorname{arccot}x$</p>
<div class="ex"><span class="lbl">ຕົວຢ່າງ</span>$\operatorname{arccot}1=\frac\pi4$ · $\operatorname{arccot}0=\frac\pi2$ · $\operatorname{arccot}(-1)=\frac{3\pi}4$</div>`],
[R`ຄຸນລັກສະນະ`, R`<ul><li>$\tan(\arctan x)=x$; $\arctan(\tan x)=x$ ສະເພາະ $x\in(-\frac\pi2;\frac\pi2)$</li><li>$\arctan x+\operatorname{arccot}x=\dfrac\pi2$</li><li>$\operatorname{arccot}x=\arctan\dfrac1x$ ສຳລັບ $x\gt0$</li><li>$\cos(\arctan x)=\dfrac1{\sqrt{1+x^2}},\quad\sin(\arctan x)=\dfrac x{\sqrt{1+x^2}}$</li></ul>`],
[R`ສູດຜົນບວກ`, R`<div class="box"><span class="lbl">ຈາກສູດ $\tan(\alpha+\beta)$</span>$$\tan(\arctan a+\arctan b)=\frac{a+b}{1-ab}$$</div>
<div class="ex"><span class="lbl">ສະແດງວ່າ $\arctan\frac12+\arctan\frac13=\frac\pi4$</span>$\tan(\dots)=\dfrac{\frac12+\frac13}{1-\frac16}=1$; ຜົນບວກຢູ່ໃນ $(0;\frac\pi2)$ → $=\frac\pi4$</div>
<div class="ex"><span class="lbl">$\tan(\operatorname{arccot}2+\operatorname{arccot}3)$</span>$=\tan(\arctan\frac12+\arctan\frac13)=1$</div>`],
[R`ຕົວຢ່າງ`, R`<div class="ex"><span class="lbl">$\cos(\arctan2)$</span>$\tan\alpha=2,\ \alpha\in(0;\frac\pi2)$ → $\cos\alpha=\frac1{\sqrt{1+4}}=\frac{\sqrt5}5$</div>
<div class="ex"><span class="lbl">$\sin\left(2\arctan\frac34\right)$</span>$=\dfrac{2\tan\alpha}{1+\tan^2\alpha}=\dfrac{\frac32}{\frac{25}{16}}=\dfrac{24}{25}$</div>`],
[R`ສະຫຼຸບບົດ`, R`<div class="tbl"><table><tr><th></th><th>ເຂດກຳນົດ</th><th>ເຂດຄ່າ</th></tr><tr><td>$\arctan x$</td><td>$\mathbb{R}$</td><td>$(-\frac\pi2;\frac\pi2)$</td></tr><tr><td>$\operatorname{arccot}x$</td><td>$\mathbb{R}$</td><td>$(0;\pi)$</td></tr></table></div><ul><li>$\arctan x+\operatorname{arccot}x=\frac\pi2$</li><li>$\tan(\arctan a+\arctan b)=\frac{a+b}{1-ab}$</li></ul>`]
],
ex:[
[R`ຈົ່ງຄິດໄລ່ $\arctan\frac{\sqrt3}3$ ແລະ $\operatorname{arccot}\sqrt3$.`, R`$\frac\pi6$ ແລະ $\frac\pi6$.`],
[R`ຈົ່ງຄິດໄລ່ $\operatorname{arccot}\left(-\sqrt3\right)$.`, R`$\pi-\frac\pi6=\frac{5\pi}6$.`],
[R`ຈົ່ງຄິດໄລ່ $\sin\left(\arctan\frac34\right)$.`, R`$\frac{3/4}{\sqrt{1+9/16}}=\frac35$.`],
[R`ຈົ່ງສະແດງວ່າ $\arctan2+\arctan3=\frac{3\pi}4$.`, R`$\tan(\dots)=\frac{5}{1-6}=-1$; ຜົນບວກຢູ່ໃນ $(\frac\pi2;\pi)$ → $\frac{3\pi}4$.`],
[R`ຈົ່ງຄິດໄລ່ $\tan(x+y)$ ເມື່ອ $x=\arctan\frac14,\ y=\arctan\frac35$.`, R`$\frac{\frac14+\frac35}{1-\frac3{20}}=\frac{17/20}{17/20}=1$.`],
[R`ຈົ່ງຄິດໄລ່ $\arctan(-1)+\operatorname{arccot}(-1)$.`, R`$-\frac\pi4+\frac{3\pi}4=\frac\pi2$.`]
],
hw:[
[R`ຈົ່ງຄິດໄລ່ $\arctan1+\operatorname{arccot}1$.`, R`$\frac\pi2$.`],
[R`ຈົ່ງຄິດໄລ່ $\cos\left(\operatorname{arccot}\frac12\right)$.`, R`$\cot\alpha=\frac12,\ \alpha\in(0;\frac\pi2)$: $\cos\alpha=\frac{1}{\sqrt5}$.`],
[R`ຈົ່ງຄິດໄລ່ $\tan\left(2\arctan\frac13\right)$.`, R`$\frac{2/3}{1-1/9}=\frac34$.`],
[R`ຈົ່ງແກ້ $\arctan x=\frac\pi3$ ແລະ $\operatorname{arccot}x=\frac{2\pi}3$.`, R`$x=\sqrt3$; $\ x=\cot\frac{2\pi}3=-\frac{\sqrt3}3$.`],
[R`ຈົ່ງສະແດງວ່າ $2\arctan\frac13+\arctan\frac17=\frac\pi4$.`, R`$\tan(2\arctan\frac13)=\frac34$; $\tan(\cdot+\arctan\frac17)=\frac{\frac34+\frac17}{1-\frac3{28}}=1$ ✓.`],
[R`ຈົ່ງຄິດໄລ່ $\sin(\arctan x)$ ຕາມ $x$.`, R`$\frac x{\sqrt{1+x^2}}$.`]
],
quiz:[
[R`ເຂດຄ່າຂອງ $\arctan x$:`, [R`$[-\frac\pi2;\frac\pi2]$`,R`$(-\frac\pi2;\frac\pi2)$`,R`$(0;\pi)$`,R`$\mathbb{R}$`],1,""],
[R`ເຂດຄ່າຂອງ $\operatorname{arccot}x$:`, [R`$(0;\pi)$`,R`$[0;\pi]$`,R`$(-\frac\pi2;\frac\pi2)$`,R`$\mathbb{R}$`],0,""],
[R`$\operatorname{arccot}(1)$`, [R`$\frac\pi4$`,R`$\frac{3\pi}4$`,R`$\frac\pi2$`,"0"],0,""],
[R`$\arctan(-\sqrt3)$`, [R`$\frac\pi3$`,R`$-\frac\pi3$`,R`$\frac{2\pi}3$`,R`$-\frac\pi6$`],1,""],
[R`$\arctan x+\operatorname{arccot}x$`, ["0",R`$\frac\pi2$`,R`$\pi$`,R`$\frac\pi4$`],1,""],
[R`$\tan(\operatorname{arccot}2+\operatorname{arccot}3)$`, ["1","−1","5",R`$\frac56$`],0,""],
[R`$\arctan\frac12+\arctan\frac13$`, [R`$\frac\pi6$`,R`$\frac\pi4$`,R`$\frac\pi3$`,R`$\frac\pi2$`],1,""],
[R`$\cos(\arctan2)$`, [R`$\frac{\sqrt5}5$`,R`$\frac{2\sqrt5}5$`,R`$\frac12$`,"2"],0,""]
]});
