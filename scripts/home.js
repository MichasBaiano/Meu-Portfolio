// Texto no idioma escolhido (scripts/idioma.js); sem ele, fica em português
const tr = o => (window.Idioma ? window.Idioma.t(o) : o.pt);

// ---------- Tema claro/escuro, menu e navegação (também usado nas páginas de projeto) ----------
(function () {
    const raiz = document.documentElement;
    const nav = document.getElementById('navegacao');
    const btnTema = document.getElementById('btn-tema');
    const btnMenu = document.getElementById('btn-menu');
    const menu = document.getElementById('menu');

    if (btnTema) {
        btnTema.addEventListener('click', () => {
            const novo = raiz.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
            raiz.setAttribute('data-theme', novo);
            try { localStorage.setItem('tema', novo); } catch (e) { }
        });
    }

    function fecharMenu() {
        if (!menu) return;
        menu.classList.remove('aberto');
        nav && nav.classList.remove('menu-aberto');
        btnMenu && btnMenu.setAttribute('aria-expanded', 'false');
    }

    if (btnMenu && menu) {
        btnMenu.addEventListener('click', () => {
            const abrir = !menu.classList.contains('aberto');
            menu.classList.toggle('aberto', abrir);
            nav.classList.toggle('menu-aberto', abrir);
            btnMenu.setAttribute('aria-expanded', String(abrir));
        });
        menu.querySelectorAll('a').forEach(a => a.addEventListener('click', fecharMenu));
        document.addEventListener('keydown', e => { if (e.key === 'Escape') fecharMenu(); });
    }

    // Fundo da barra ao rolar
    const aoRolar = () => nav && nav.classList.toggle('rolou', window.scrollY > 10);
    aoRolar();
    window.addEventListener('scroll', aoRolar, { passive: true });

    // Ano do rodapé
    const ano = document.getElementById('ano');
    if (ano) ano.textContent = new Date().getFullYear();

    // Elementos que aparecem ao rolar (com pequeno atraso em sequência)
    const revelar = document.querySelectorAll('.revelar');
    if ('IntersectionObserver' in window) {
        const grupos = new Map();
        revelar.forEach(el => {
            const pai = el.parentElement;
            const i = grupos.get(pai) || 0;
            el.style.setProperty('--atraso', `${Math.min(i, 6) * 0.08}s`);
            grupos.set(pai, i + 1);
        });
        const obs = new IntersectionObserver(entradas => {
            entradas.forEach(en => {
                if (en.isIntersecting) {
                    en.target.classList.add('visivel');
                    obs.unobserve(en.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
        revelar.forEach(el => obs.observe(el));
    } else {
        revelar.forEach(el => el.classList.add('visivel'));
    }

    // Destaca no menu a seção visível
    const links = document.querySelectorAll('.menu-link[href^="#"]');
    const secoes = [...links].map(l => document.querySelector(l.getAttribute('href'))).filter(Boolean);
    if (secoes.length && 'IntersectionObserver' in window) {
        const obsMenu = new IntersectionObserver(entradas => {
            entradas.forEach(en => {
                if (en.isIntersecting) {
                    links.forEach(l => l.classList.toggle('ativo', l.getAttribute('href') === '#' + en.target.id));
                }
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        secoes.forEach(s => obsMenu.observe(s));
    }
})();

// ---------- Efeito de digitação no hero ----------
(function () {
    const alvo = document.getElementById('cargo-digitado');
    if (!alvo) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const listas = {
        pt: ['Full Stack', 'Back-end com Python', 'Game Dev em Unity', 'Front-end'],
        en: ['Full Stack', 'Python Back-end', 'Unity Game', 'Front-end'],
        es: ['Full Stack', 'Back-end con Python', 'Game Dev en Unity', 'Front-end']
    };
    let cargos = tr(listas);
    let i = 0, letra = cargos[0].length, apagando = true;
    document.addEventListener('idioma', () => {
        cargos = tr(listas);
        i = i % cargos.length;
        letra = Math.min(letra, cargos[i].length);
    });

    function passo() {
        const atual = cargos[i];
        letra += apagando ? -1 : 1;
        alvo.textContent = atual.slice(0, letra);

        let espera = apagando ? 45 : 90;
        if (!apagando && letra === atual.length) { apagando = true; espera = 1800; }
        else if (apagando && letra === 0) { apagando = false; i = (i + 1) % cargos.length; espera = 350; }
        setTimeout(passo, espera);
    }
    setTimeout(passo, 2600);
})();

// ---------- Janela de código do hero (abas + linhas digitadas) ----------
(function () {
    const corpo = document.querySelector('#janela-corpo code');
    const rodape = document.getElementById('janela-rodape');
    const abas = document.querySelectorAll('.janela-abas .aba');
    if (!corpo || !abas.length) return;

    // Marcação simples: [k]=palavra-chave [c]=classe [s]=texto [f]=função [m]=comentário
    const arquivos = {
        perfil: {
            rodape: { pt: 'Python · perfil', en: 'Python · profile', es: 'Python · perfil' },
            linhas: [
                '[k]class[/] [c]Dev[/]:',
                '    nome = [s]"Michel Júnior"[/]',
                '    cidade = [s]"Pedro II, PI"[/]',
                '    formacao = [s]"ADS · IFPI"[/]',
                '    stack = [[s]"Python"[/], [s]"Java"[/], [s]"C#"[/]]',
                { pt: '    disponivel = [k]True[/]  [m]# vamos conversar?[/]', en: '    disponivel = [k]True[/]  [m]# let\'s talk?[/]', es: '    disponivel = [k]True[/]  [m]# ¿hablamos?[/]' }
            ]
        },
        flask: {
            rodape: { pt: 'Python · Flask (Capelão Bet)' },
            linhas: [
                '[k]from[/] flask [k]import[/] Flask, render_template',
                '',
                'app = [f]Flask[/](__name__)',
                '',
                '[f]@app.route[/]([s]"/apostas"[/])',
                '[k]def[/] [f]listar_apostas[/]():',
                '    [k]return[/] [f]render_template[/]([s]"apostas.html"[/])'
            ]
        },
        java: {
            rodape: { pt: 'Java · Swing (Urna Eletrônica)', en: 'Java · Swing (Voting Machine)', es: 'Java · Swing (Urna Electrónica)' },
            linhas: [
                '[k]public class[/] [c]Urna[/] {',
                '    [k]private[/] Map<String, [c]Integer[/]> votos = [k]new[/] [c]HashMap[/]<>();',
                '',
                '    [k]public void[/] [f]votar[/](String numero) {',
                '        votos.[f]merge[/](numero, 1, [c]Integer[/]::sum);',
                '        [c]Som[/].[f]tocar[/]([s]"confirma.wav"[/]);',
                '    }',
                '}'
            ]
        },
        js: {
            rodape: { pt: 'JavaScript · formulário deste site', en: 'JavaScript · this site\'s form', es: 'JavaScript · formulario de este sitio' },
            linhas: [
                '[k]function[/] [f]enviarWhatsapp[/](evento) {',
                '    evento.[f]preventDefault[/]();',
                '    [k]const[/] nome = form.nome.value;',
                '    [k]const[/] texto = [s]`Fala Michel! Me chamo ${nome}`[/];',
                '    window.[f]open[/]([s]`https://wa.me/?text=${texto}`[/]);',
                '}'
            ]
        },
        unity: {
            rodape: { pt: 'C# · Unity (Brilho Perdido)' },
            linhas: [
                '[k]public class[/] [c]Player[/] : [c]MonoBehaviour[/] {',
                '    [k]public float[/] velocidade = 5f;',
                '',
                '    [k]void[/] [f]Update[/]() {',
                '        [k]float[/] x = Input.[f]GetAxis[/]([s]"Horizontal"[/]);',
                '        transform.[f]Translate[/](x * velocidade * Time.deltaTime, 0, 0);',
                '    }',
                '}'
            ]
        }
    };

    const classes = { k: 'tk-kw', c: 'tk-cl', s: 'tk-str', f: 'tk-fn', m: 'tk-cm' };
    const escapar = t => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const paraHtml = l => escapar(l).replace(/\[(k|c|s|f|m)\](.*?)\[\/\]/g, (_, t, txt) => `<span class="${classes[t]}">${txt}</span>`);
    const tamanho = l => l.replace(/\[(k|c|s|f|m)\]|\[\/\]/g, '').length;
    const semMovimento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function mostrar(id, inicio, porLetra) {
        const arq = arquivos[id];
        let t = inicio;
        atualId = id;
        corpo.innerHTML = arq.linhas.map(l => {
            if (typeof l === 'object') l = tr(l);
            const n = Math.max(tamanho(l), 1);
            const d = Math.max(0.1, n * porLetra);
            const estilo = semMovimento ? 'width:auto;animation:none' : `--n:${n};--d:${d}s;--t:${t}s`;
            t += d + 0.05;
            return `<span class="linha" style="${estilo}">${paraHtml(l) || ' '}</span>`;
        }).join('');
        rodape.textContent = tr(arq.rodape);
        abas.forEach(a => a.setAttribute('aria-selected', String(a.dataset.arquivo === id)));
    }

    abas.forEach(a => a.addEventListener('click', () => mostrar(a.dataset.arquivo, 0.05, 0.012)));
    let atualId = 'perfil';
    mostrar('perfil', 0.9, 0.035);
    document.addEventListener('idioma', () => {
        const arq = arquivos[atualId];
        rodape.textContent = tr(arq.rodape);
        // Só reescreve as linhas que mudam com o idioma, sem reiniciar a digitação
        const spans = corpo.querySelectorAll('.linha');
        arq.linhas.forEach((l, n) => {
            if (typeof l !== 'object' || !spans[n]) return;
            spans[n].innerHTML = paraHtml(tr(l)) || ' ';
            spans[n].style.cssText = 'width:auto;animation:none';
        });
    });
})();

// ---------- Carrossel de projetos ----------
(function () {
    const trilho = document.getElementById('carrossel-trilho');
    const ant = document.getElementById('carrossel-ant');
    const prox = document.getElementById('carrossel-prox');
    const status = document.getElementById('carrossel-status');
    if (!trilho) return;
    const cards = [...trilho.children];

    function estado() {
        const passo = cards[1] ? cards[1].offsetLeft - cards[0].offsetLeft : trilho.clientWidth;
        const primeiro = Math.round(trilho.scrollLeft / passo);
        const vao = cards[1] ? passo - cards[0].offsetWidth : 0;
        const visiveis = Math.max(1, Math.floor((trilho.clientWidth + vao + 2) / passo));
        const fim = trilho.scrollLeft + trilho.clientWidth >= trilho.scrollWidth - 4;
        return { passo, primeiro, visiveis, fim };
    }

    function atualizar() {
        const e = estado();
        const ate = e.fim ? cards.length : Math.min(e.primeiro + e.visiveis, cards.length);
        status.textContent = tr({
            pt: `Mostrando ${e.primeiro + 1}–${ate} de ${cards.length}`,
            en: `Showing ${e.primeiro + 1}–${ate} of ${cards.length}`,
            es: `Mostrando ${e.primeiro + 1}–${ate} de ${cards.length}`
        });
        ant.disabled = trilho.scrollLeft <= 4;
        prox.disabled = e.fim;
    }

    function mover(direcao) {
        const e = estado();
        const alvo = cards[Math.max(0, Math.min(cards.length - 1, e.primeiro + direcao * e.visiveis))];
        trilho.scrollTo({ left: alvo.offsetLeft - cards[0].offsetLeft, behavior: 'smooth' });
    }

    ant.addEventListener('click', () => mover(-1));
    prox.addEventListener('click', () => mover(1));
    trilho.addEventListener('scroll', () => requestAnimationFrame(atualizar), { passive: true });
    window.addEventListener('resize', atualizar);
    trilho.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') { e.preventDefault(); mover(1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); mover(-1); }
    });
    document.addEventListener('idioma', atualizar);
    atualizar();
})();

// ---------- Rede de pontos do hero (reage ao mouse) ----------
(function () {
    const hero = document.getElementById('inicio');
    const canvas = document.getElementById('hero-rede');
    if (!hero || !canvas || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    const calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mouse = { x: -9999, y: -9999, ativo: false };
    const RAIO_MOUSE = 170;
    const DIST_LINHA = 125;
    let pontos = [];
    let faiscas = [];   // partículas da explosão do clique
    let ondas = [];     // anéis que se espalham do clique
    let globo = [];     // pontos do globo 3D (esfera de Fibonacci)
    let meteoros = [];
    const giro = { y: 0, x: -0.35, alvoX: -0.35, extra: 0, pulso: 0 };
    let proximoMeteoro = 1200, ultimoTempo = 0;
    let largura = 0, altura = 0, dpr = 1, rodando = false, visivel = true, quadro = 0;

    function criar() {
        const r = hero.getBoundingClientRect();
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        largura = r.width; altura = r.height;
        canvas.width = largura * dpr; canvas.height = altura * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const total = Math.round(Math.min(130, Math.max(40, (largura * altura) / 11000)));
        pontos = Array.from({ length: total }, () => ({
            x: Math.random() * largura,
            y: Math.random() * altura,
            vx: (Math.random() - 0.5) * 0.35,
            vy: (Math.random() - 0.5) * 0.35,
            r: Math.random() * 1.6 + 0.8
        }));
        const n = largura < 700 ? 260 : 460;
        const ouro = Math.PI * (3 - Math.sqrt(5));
        globo = Array.from({ length: n }, (_, i) => {
            const y = 1 - (i / (n - 1)) * 2, rr = Math.sqrt(1 - y * y), t = ouro * i;
            return { x: Math.cos(t) * rr, y, z: Math.sin(t) * rr };
        });
    }

    // Globo de partículas girando atrás do conteúdo; o mouse inclina e acelera
    function desenharGlobo() {
        if (!calmo) {
            giro.y += 0.0035 + giro.extra;
            giro.extra *= 0.96;
            giro.x += (giro.alvoX - giro.x) * 0.04;
            giro.pulso *= 0.93;
        }
        const R = Math.min(largura * 0.38, altura * 0.42) * (1 + giro.pulso);
        const cx = largura / 2, cy = altura * 0.52;
        const sy = Math.sin(giro.y), cyy = Math.cos(giro.y), sx = Math.sin(giro.x), cxx = Math.cos(giro.x);
        for (const p of globo) {
            const x1 = p.x * cyy + p.z * sy, z1 = -p.x * sy + p.z * cyy;
            const y2 = p.y * cxx - z1 * sx, z2 = p.y * sx + z1 * cxx;
            const prof = (z2 + 1) / 2;                 // 0 = fundo, 1 = frente
            const esc = 1 / (1.6 - z2 * 0.6);
            const px = cx + x1 * R * esc * 1.6, py = cy + y2 * R * esc * 1.6;
            ctx.fillStyle = `hsla(${205 + prof * 30}, 100%, ${72 + prof * 20}%, ${0.12 + prof * 0.7})`;
            const tam = 0.8 + prof * 2.2;
            ctx.fillRect(px - tam / 2, py - tam / 2, tam, tam);
        }
        // Anel inclinado com um "satélite" brilhante
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.35);
        ctx.strokeStyle = 'rgba(143, 176, 255, 0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.ellipse(0, 0, R * 1.25, R * 0.32, 0, 0, Math.PI * 2); ctx.stroke();
        const a = giro.y * 2.2;
        const sxp = Math.cos(a) * R * 1.25, syp = Math.sin(a) * R * 0.32;
        const brilho = ctx.createRadialGradient(sxp, syp, 0, sxp, syp, 14);
        brilho.addColorStop(0, 'rgba(255,255,255,0.95)'); brilho.addColorStop(1, 'rgba(143,176,255,0)');
        ctx.fillStyle = brilho;
        ctx.beginPath(); ctx.arc(sxp, syp, 14, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    // Estrelas cadentes de tempos em tempos
    function desenharMeteoros(agora) {
        const dt = ultimoTempo ? Math.min(agora - ultimoTempo, 50) : 16;
        ultimoTempo = agora;
        proximoMeteoro -= dt;
        if (proximoMeteoro <= 0) {
            proximoMeteoro = 1800 + Math.random() * 2600;
            const ang = Math.PI * (0.8 + Math.random() * 0.1);
            const vel = 9 + Math.random() * 6;
            meteoros.push({ x: largura * (0.35 + Math.random() * 0.75), y: -30, vx: Math.cos(ang) * vel, vy: -Math.sin(ang) * vel * -1, cauda: 140 + Math.random() * 120 });
        }
        meteoros = meteoros.filter(m => m.x > -300 && m.y < altura + 300);
        for (const m of meteoros) {
            m.x += m.vx; m.y += m.vy;
            const v = Math.hypot(m.vx, m.vy), tx = m.x - (m.vx / v) * m.cauda, ty = m.y - (m.vy / v) * m.cauda;
            const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
            g.addColorStop(0, 'rgba(255,255,255,0.95)'); g.addColorStop(0.3, 'rgba(184,201,255,0.45)'); g.addColorStop(1, 'rgba(184,201,255,0)');
            ctx.strokeStyle = g; ctx.lineWidth = 2; ctx.lineCap = 'round';
            ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty); ctx.stroke();
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2); ctx.fill();
        }
    }

    function desenhar(agora) {
        ctx.clearRect(0, 0, largura, altura);
        desenharGlobo();
        if (!calmo) desenharMeteoros(agora || performance.now());
        for (const p of pontos) {
            if (!calmo) {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > largura) p.vx *= -1;
                if (p.y < 0 || p.y > altura) p.vy *= -1;
            }
            if (p.ix) { p.x += p.ix; p.y += p.iy; p.ix *= 0.92; p.iy *= 0.92; if (Math.abs(p.ix) < 0.01) p.ix = p.iy = 0; }
            if (mouse.ativo) {
                const dx = p.x - mouse.x, dy = p.y - mouse.y;
                const d = Math.hypot(dx, dy);
                if (d < RAIO_MOUSE && d > 0) {
                    const forca = (1 - d / RAIO_MOUSE) * 2.2;
                    p.x += (dx / d) * forca; p.y += (dy / d) * forca;
                }
            }
        }
        for (let i = 0; i < pontos.length; i++) {
            const a = pontos[i];
            for (let j = i + 1; j < pontos.length; j++) {
                const b = pontos[j];
                const d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < DIST_LINHA) {
                    ctx.strokeStyle = `rgba(184, 201, 255, ${0.16 * (1 - d / DIST_LINHA)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
                }
            }
            if (mouse.ativo) {
                const d = Math.hypot(a.x - mouse.x, a.y - mouse.y);
                if (d < RAIO_MOUSE * 1.25) {
                    ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 * (1 - d / (RAIO_MOUSE * 1.25))})`;
                    ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
                }
            }
        }
        for (const p of pontos) {
            const perto = mouse.ativo && Math.hypot(p.x - mouse.x, p.y - mouse.y) < RAIO_MOUSE * 1.25;
            ctx.fillStyle = perto ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.5)';
            ctx.beginPath(); ctx.arc(p.x, p.y, perto ? p.r + 0.6 : p.r, 0, Math.PI * 2); ctx.fill();
        }
        // Anéis e faíscas do clique
        ondas = ondas.filter(o => (o.vida -= 0.018) > 0);
        for (const o of ondas) {
            o.r += 6 * o.vida + 1.5;
            ctx.strokeStyle = `rgba(184, 201, 255, ${o.vida * 0.7})`;
            ctx.lineWidth = 2 * o.vida + 0.5;
            ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.stroke();
        }
        faiscas = faiscas.filter(f => (f.vida -= 0.016) > 0);
        for (const f of faiscas) {
            f.x += f.vx; f.y += f.vy; f.vx *= 0.95; f.vy *= 0.95; f.vy += 0.03;
            ctx.fillStyle = `hsla(${f.cor}, 100%, 80%, ${f.vida})`;
            ctx.beginPath(); ctx.arc(f.x, f.y, f.r * f.vida + 0.4, 0, Math.PI * 2); ctx.fill();
        }
    }

    function explodir(x, y) {
        ondas.push({ x, y, r: 4, vida: 1 }, { x, y, r: 0, vida: 0.7 });
        for (let n = 0; n < 34; n++) {
            const ang = Math.random() * Math.PI * 2, vel = Math.random() * 5 + 1.5;
            faiscas.push({ x, y, vx: Math.cos(ang) * vel, vy: Math.sin(ang) * vel, r: Math.random() * 2.2 + 1, vida: 1, cor: 205 + Math.random() * 60 });
        }
        // Empurra os pontos da rede para longe do clique
        for (const p of pontos) {
            const dx = p.x - x, dy = p.y - y, d = Math.hypot(dx, dy);
            if (d < 260 && d > 0) { const f = (1 - d / 260) * 9; p.ix = (dx / d) * f; p.iy = (dy / d) * f; }
        }
    }

    function laco(agora) {
        if (!rodando) return;
        desenhar(agora);
        quadro = requestAnimationFrame(laco);
    }

    function ligar() {
        if (rodando || !visivel || document.hidden) return;
        rodando = true; quadro = requestAnimationFrame(laco);
    }
    function desligar() { rodando = false; cancelAnimationFrame(quadro); }

    hero.addEventListener('pointermove', e => {
        const r = hero.getBoundingClientRect();
        mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.ativo = true;
        hero.style.setProperty('--mx', mouse.x + 'px');
        hero.style.setProperty('--my', mouse.y + 'px');
        hero.style.setProperty('--brilho', '1');
        if (!calmo) {
            // -1 a 1 a partir do centro: o conteúdo se desloca e a janela inclina em 3D
            const nx = (mouse.x / r.width) * 2 - 1, ny = (mouse.y / r.height) * 2 - 1;
            hero.style.setProperty('--cx', (nx * -10).toFixed(1) + 'px');
            hero.style.setProperty('--cy', (ny * -8).toFixed(1) + 'px');
            hero.style.setProperty('--jy', (nx * 9).toFixed(2) + 'deg');
            hero.style.setProperty('--jx', (ny * -7).toFixed(2) + 'deg');
            giro.alvoX = -0.35 + ny * 0.6;
            giro.extra += Math.abs(e.movementX || 0) * 0.00008;
        }
        if (calmo) desenhar();
    });
    hero.addEventListener('pointerdown', e => {
        if (calmo || e.target.closest('a, button, .janela-codigo')) return;
        const r = hero.getBoundingClientRect();
        explodir(e.clientX - r.left, e.clientY - r.top);
        giro.pulso = 0.12; giro.extra += 0.04;
    });
    hero.addEventListener('pointerleave', () => {
        mouse.ativo = false;
        hero.style.setProperty('--brilho', '0');
        ['--cx', '--cy', '--jx', '--jy'].forEach(v => hero.style.removeProperty(v));
        if (calmo) desenhar();
    });

    let espera;
    window.addEventListener('resize', () => {
        clearTimeout(espera);
        espera = setTimeout(() => { criar(); desenhar(); }, 150);
    });

    if ('IntersectionObserver' in window) {
        new IntersectionObserver(([e]) => {
            visivel = e.isIntersecting;
            if (calmo) return;
            visivel ? ligar() : desligar();
        }).observe(hero);
    }
    document.addEventListener('visibilitychange', () => {
        if (calmo) return;
        document.hidden ? desligar() : ligar();
    });

    criar();
    desenhar();
    if (!calmo) ligar();
})();

// ---------- Nome do hero: cada letra entra caindo e pula ao passar o mouse ----------
(function () {
    const nome = document.getElementById('hero-nome');
    if (!nome) return;
    const texto = nome.textContent.trim();
    let n = 0;
    // Cada palavra fica inteira na mesma linha; cada letra é um span animável
    nome.innerHTML = texto.split(' ').map(palavra =>
        '<span class="palavra" aria-hidden="true">' +
        [...palavra].map(ch => `<span class="letra" style="--n:${n++}">${ch}</span>`).join('') +
        '</span>').join(' ');
    nome.querySelectorAll('.letra').forEach(l => {
        l.addEventListener('pointerenter', () => {
            l.classList.add('pulo');
            setTimeout(() => l.classList.remove('pulo'), 200);  // sobe rápido e volta quicando
        });
    });
})();

// ---------- Foto do Sobre: vira partículas que o visitante pode espalhar e explodir ----------
(function () {
    const palco = document.getElementById('foto-palco');
    const canvas = document.getElementById('foto-particulas');
    const img = palco && palco.querySelector('.foto-perfil');
    if (!palco || !canvas || !img || !canvas.getContext) return;

    const ctx = canvas.getContext('2d');
    const MARGEM = 70;          // mesma folga do CSS (.foto-particulas { inset: -70px })
    const BORDA = 4;            // padding da moldura
    let dpr = 1, W = 0, H = 0, passo = 3, parts = [], buf = null, foto = null;
    let rodando = false, pronto = false, caos = 0;
    const mouse = { x: 0, y: 0, vx: 0, vy: 0, ativo: false };

    // Órbita em forma de retângulo arredondado (superelipse) por fora da foto,
    // assim os ícones nunca passam por cima do rosto
    const icones = [...palco.querySelectorAll('.foto-orbita span')];
    let semiX = 200, semiY = 240, anguloOrbita = 0, orbitando = false;
    const calmoOrbita = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function raioOrbita() {
        const meio = icones[0] ? icones[0].offsetWidth / 2 : 26;
        const folga = palco.offsetWidth < 300 ? 18 : 26;
        semiX = palco.offsetWidth / 2 + meio + folga;
        semiY = palco.offsetHeight / 2 + meio + folga;
        posicionarIcones();
    }

    function posicionarIcones() {
        const n = 6;
        icones.forEach((ic, i) => {
            const t = anguloOrbita + (i / icones.length) * Math.PI * 2;
            const c = Math.cos(t), s = Math.sin(t);
            const r = Math.pow(Math.pow(Math.abs(c / semiX), n) + Math.pow(Math.abs(s / semiY), n), -1 / n);
            ic.style.transform = `translate(${(c * r).toFixed(1)}px, ${(s * r).toFixed(1)}px)`;
        });
    }

    function girarOrbita() {
        if (!orbitando) return;
        anguloOrbita += 0.0045;
        posicionarIcones();
        requestAnimationFrame(girarOrbita);
    }

    if ('IntersectionObserver' in window && !calmoOrbita) {
        new IntersectionObserver(([e]) => {
            const antes = orbitando;
            orbitando = e.isIntersecting;
            if (orbitando && !antes) requestAnimationFrame(girarOrbita);
        }).observe(palco);
    }

    function preparar() {
        const fw = palco.offsetWidth, fh = palco.offsetHeight;
        if (!fw || !img.naturalWidth) return;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = Math.round((fw + MARGEM * 2) * dpr);
        H = Math.round((fh + MARGEM * 2) * dpr);
        canvas.width = W; canvas.height = H;

        // Desenha a foto (mesmo enquadramento do CSS: cover, centro 25%) num canvas de apoio
        const ix = (MARGEM + BORDA) * dpr, iy = (MARGEM + BORDA) * dpr;
        const iw = (fw - BORDA * 2) * dpr, ih = (fh - BORDA * 2) * dpr;
        foto = document.createElement('canvas');
        foto.width = W; foto.height = H;
        const fc = foto.getContext('2d');
        const esc = Math.max(iw / img.naturalWidth, ih / img.naturalHeight);
        const dw = img.naturalWidth * esc, dh = img.naturalHeight * esc;
        fc.save();
        fc.beginPath();
        if (fc.roundRect) fc.roundRect(ix, iy, iw, ih, 24 * dpr); else fc.rect(ix, iy, iw, ih);
        fc.clip();
        fc.drawImage(img, ix + (iw - dw) / 2, iy + (ih - dh) * 0.25, dw, dh);
        fc.restore();

        let dados;
        try { dados = fc.getImageData(0, 0, W, H).data; } catch (e) { return; } // imagem de outro domínio: fica a foto normal

        passo = Math.max(2, Math.round((fw < 300 ? 4 : 3) * dpr));
        parts = [];
        for (let y = iy; y < iy + ih; y += passo) {
            for (let x = ix; x < ix + iw; x += passo) {
                const k = ((y | 0) * W + (x | 0)) * 4;
                if (dados[k + 3] < 30) continue;
                parts.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, r: dados[k], g: dados[k + 1], b: dados[k + 2] });
            }
        }
        buf = ctx.createImageData(W, H);
        pronto = true;
        palco.classList.add('particulas-ativas');
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(foto, 0, 0);
    }

    function quadro() {
        const d = buf.data;
        d.fill(0);
        const mx = mouse.x * dpr, my = mouse.y * dpr, R = 85 * dpr, R2 = R * R;
        const mola = caos > 0 ? 0.006 : 0.05, atrito = caos > 0 ? 0.965 : 0.85;
        if (caos > 0) caos--;
        let mov = 0;
        for (const p of parts) {
            if (mouse.ativo) {
                const dx = p.x - mx, dy = p.y - my, q = dx * dx + dy * dy;
                if (q < R2) {
                    const dist = Math.sqrt(q) || 1, f = 1 - dist / R;
                    p.vx += (dx / dist) * f * 7 * dpr + mouse.vx * dpr * f * 0.25;
                    p.vy += (dy / dist) * f * 7 * dpr + mouse.vy * dpr * f * 0.25;
                }
            }
            p.vx = (p.vx + (p.hx - p.x) * mola) * atrito;
            p.vy = (p.vy + (p.hy - p.y) * mola) * atrito;
            p.x += p.vx; p.y += p.vy;
            const m = Math.abs(p.x - p.hx) + Math.abs(p.y - p.hy);
            if (m > mov) mov = m;

            const x0 = p.x | 0, y0 = p.y | 0;
            for (let yy = y0; yy < y0 + passo; yy++) {
                if (yy < 0 || yy >= H) continue;
                let k = (yy * W + x0) * 4;
                for (let xx = x0; xx < x0 + passo; xx++, k += 4) {
                    if (xx < 0 || xx >= W) continue;
                    d[k] = p.r; d[k + 1] = p.g; d[k + 2] = p.b; d[k + 3] = 255;
                }
            }
        }
        ctx.putImageData(buf, 0, 0);
        mouse.vx *= 0.5; mouse.vy *= 0.5;
        return mov;
    }

    function laco() {
        const mov = quadro();
        if (mov < 0.8 && !mouse.ativo && caos <= 0) {
            // Tudo no lugar: volta a desenhar a foto nítida e para o laço
            parts.forEach(p => { p.x = p.hx; p.y = p.hy; p.vx = p.vy = 0; });
            ctx.clearRect(0, 0, W, H);
            ctx.drawImage(foto, 0, 0);
            rodando = false;
            return;
        }
        requestAnimationFrame(laco);
    }

    function acordar() {
        if (!pronto || rodando) return;
        rodando = true;
        requestAnimationFrame(laco);
    }

    function posicao(e) {
        const r = canvas.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    canvas.addEventListener('pointermove', e => {
        const p = posicao(e);
        if (mouse.ativo) { mouse.vx = p.x - mouse.x; mouse.vy = p.y - mouse.y; }
        mouse.x = p.x; mouse.y = p.y; mouse.ativo = true;
        acordar();
    });
    canvas.addEventListener('pointerleave', () => { mouse.ativo = false; });
    canvas.addEventListener('pointercancel', () => { mouse.ativo = false; });
    canvas.addEventListener('click', e => {
        if (!pronto) return;
        const c = posicao(e), cx = c.x * dpr, cy = c.y * dpr;
        for (const p of parts) {
            const dx = p.x - cx, dy = p.y - cy, dist = Math.hypot(dx, dy) || 1;
            const v = (Math.random() * 16 + 8) * dpr * Math.max(0.35, 1 - dist / (400 * dpr));
            const ang = Math.atan2(dy, dx) + (Math.random() - 0.5) * 0.9;
            p.vx += Math.cos(ang) * v; p.vy += Math.sin(ang) * v;
        }
        caos = 45;
        acordar();
    });

    function iniciar() {
        raioOrbita();
        if (img.complete && img.naturalWidth) preparar();
        else img.addEventListener('load', preparar, { once: true });
    }

    let espera;
    window.addEventListener('resize', () => {
        raioOrbita();
        clearTimeout(espera);
        espera = setTimeout(() => { if (pronto) preparar(); }, 200);
    });

    // Só monta as partículas quando a foto chega perto da tela
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(([e]) => {
            if (e.isIntersecting) { obs.disconnect(); iniciar(); }
        }, { rootMargin: '300px' });
        obs.observe(palco);
    } else {
        iniciar();
    }
})();

// ---------- Formulário de contato via WhatsApp ----------
function enviarWhatsapp(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();
    const telefone = '5586994958052';

    const texto = tr({
        pt: `Fala Michel! Me chamo ${nome}, ${mensagem}`,
        en: `Hi Michel! My name is ${nome}. ${mensagem}`,
        es: `¡Hola Michel! Me llamo ${nome}. ${mensagem}`
    });
    const url = `https://wa.me/${telefone}?text=${encodeURIComponent(texto)}`;

    window.open(url, '_blank', 'noopener');
}

/* Botões "Baixar CV" apontam para o currículo no idioma escolhido */
(function () {
    const arquivos = {
        pt: './assets/Curriculo/Curriculo - Michel.pdf',
        en: './assets/Curriculo/Curriculo - Michel - EN.pdf',
        es: './assets/Curriculo/Curriculo - Michel - ES.pdf'
    };
    const ajustar = () => {
        const idioma = (window.Idioma && window.Idioma.atual && window.Idioma.atual()) || 'pt';
        document.querySelectorAll('a[data-cv]').forEach(a => { a.href = arquivos[idioma] || arquivos.pt; });
    };
    document.addEventListener('idioma', ajustar);
    ajustar();
})();

/* Telas reais do sistema da Eureka: troca sozinha e pelas abas */
(function () {
    const telas = document.querySelectorAll('.eureka-tela');
    const abas = document.querySelectorAll('.eureka-aba');
    const caixaAbas = document.querySelector('.eureka-abas');
    if (!telas.length || !abas.length) return;
    let atual = 0;
    let visivel = false;

    const mostrar = (i) => {
        atual = (i + telas.length) % telas.length;
        telas.forEach((t, n) => t.classList.toggle('ativa', n === atual));
        abas.forEach((a, n) => {
            a.classList.toggle('ativa', n === atual);
            a.setAttribute('aria-selected', n === atual ? 'true' : 'false');
        });
        const aba = abas[atual];
        caixaAbas.scrollTo({ left: aba.offsetLeft - caixaAbas.clientWidth / 2 + aba.offsetWidth / 2, behavior: 'smooth' });
    };

    abas.forEach((aba, n) => {
        aba.setAttribute('role', 'tab');
        aba.addEventListener('click', () => mostrar(n));
        // a barrinha da aba ativa chegou ao fim: passa para a próxima tela
        aba.addEventListener('animationend', (e) => {
            if (e.animationName === 'eureka-tempo' && n === atual) mostrar(atual + 1);
        });
    });

    // só corre o tempo quando o bloco está na tela
    const parar = () => caixaAbas.classList.toggle('parado', !visivel || document.hidden);
    new IntersectionObserver(([e]) => { visivel = e.isIntersecting; parar(); }, { threshold: 0.35 })
        .observe(document.getElementById('eureka-telas'));
    document.addEventListener('visibilitychange', parar);
    parar();
    mostrar(0);
})();
