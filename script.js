document.addEventListener('DOMContentLoaded', () => {
  // 1. Atualiza o ano automaticamente no rodapé
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Controle do Menu Mobile (Hambúrguer)
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('active');
      menuToggle.setAttribute('aria-expanded', isOpen);
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Máscara automática para o campo de WhatsApp
  const whatsappInput = document.getElementById('whatsapp');
  if (whatsappInput) {
    whatsappInput.addEventListener('input', (e) => {
      let value = e.target.value.replace(/\D/g, '');
      if (value.length > 11) value = value.slice(0, 11);

      if (value.length > 6) {
        value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7)}`;
      } else if (value.length > 2) {
        value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
      } else if (value.length > 0) {
        value = `(${value}`;
      }

      e.target.value = value;
    });
  }

  // =========================================================
  // 4. EXEMPLOS INTERATIVOS ENCORPADOS E RESPONSIVOS
  // =========================================================
  const WHATSAPP_NUMBER = '5531994558228';

  const demoConfig = {
    clinica: {
      title: 'Clínica Sorriso & Saúde',
      styles: `
        .clinic-showcase {
          background: #f8fafc;
          color: #334155;
          min-height: 100%;
          width: 100%;
          overflow-x: hidden;
          font-family: 'Inter', sans-serif;
        }
        .clinic-showcase *,
        .clinic-showcase *::before,
        .clinic-showcase *::after {
          box-sizing: border-box;
          min-width: 0;
        }
        .clinic-showcase h1,
        .clinic-showcase h2,
        .clinic-showcase h3,
        .clinic-showcase h4 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #0f172a;
          overflow-wrap: break-word;
        }
        .clinic-inner {
          max-width: 1120px;
          margin: 0 auto;
          width: 100%;
        }
        .clinic-topbar-wrap {
          background: rgba(255, 255, 255, 0.96);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #e2e8f0;
          position: sticky;
          top: 0;
          z-index: 10;
        }
        .clinic-topbar {
          max-width: 1120px;
          margin: 0 auto;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .clinic-brand {
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 800;
          font-size: 1.05rem;
          color: #0369a1;
          white-space: nowrap;
        }
        .clinic-nav {
          display: flex;
          gap: 20px;
          font-size: 0.9rem;
          font-weight: 600;
          color: #475569;
        }
        .clinic-nav a:hover { color: #0284c7; }
        .clinic-btn-wa {
          background: #16a34a;
          color: #ffffff;
          padding: 11px 16px;
          border-radius: 10px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 700;
          font-size: 0.86rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          box-shadow: 0 8px 20px rgba(22, 163, 74, 0.22);
          transition: transform 0.2s ease, background-color 0.2s ease;
          text-align: center;
        }
        .clinic-btn-wa:hover { background: #15803d; transform: translateY(-2px); }
        .clinic-btn-outline {
          background: #ffffff;
          color: #0369a1;
          border: 1.5px solid #bae6fd;
          padding: 11px 16px;
          border-radius: 10px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 700;
          font-size: 0.86rem;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          text-align: center;
        }
        .clinic-hero-wrap {
          padding: 36px 20px;
          background: linear-gradient(135deg, #e0f2fe 0%, #f0fdfa 55%, #ffffff 100%);
        }
        .clinic-hero {
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          gap: 32px;
          align-items: center;
        }
        .clinic-tag {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: #ffffff;
          color: #0369a1;
          border: 1px solid #bae6fd;
          padding: 6px 12px;
          border-radius: 999px;
          font-size: 0.76rem;
          font-weight: 700;
          margin-bottom: 14px;
          max-width: 100%;
        }
        .clinic-hero h1 {
          font-size: clamp(1.55rem, 3vw, 2.4rem);
          line-height: 1.18;
          margin-bottom: 12px;
        }
        .clinic-hero p {
          font-size: 0.95rem;
          line-height: 1.6;
          color: #475569;
          margin-bottom: 20px;
        }
        .clinic-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 18px;
        }
        .clinic-trust-row {
          display: flex;
          flex-wrap: wrap;
          gap: 10px 14px;
          font-size: 0.82rem;
          font-weight: 600;
          color: #0f172a;
        }
        .clinic-visual-stack {
          display: grid;
          gap: 14px;
        }
        .clinic-photo-card {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          box-shadow: 0 14px 30px rgba(15, 23, 42, 0.12);
          border: 3px solid #ffffff;
        }
        .clinic-photo-card img {
          width: 100%;
          height: 220px;
          object-fit: cover;
          display: block;
        }
        .clinic-photo-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 10px 14px;
          background: linear-gradient(transparent, rgba(15, 23, 42, 0.86));
          color: #ffffff;
          font-size: 0.8rem;
          font-weight: 600;
        }
        .clinic-art-strip {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 14px;
          display: flex;
          align-items: center;
          gap: 12px;
          box-shadow: 0 6px 16px rgba(15, 23, 42, 0.05);
        }
        .clinic-art-strip strong {
          display: block;
          font-size: 0.88rem;
          color: #0f172a;
          margin-bottom: 2px;
        }
        .clinic-art-strip span {
          font-size: 0.8rem;
          line-height: 1.45;
          color: #64748b;
          display: block;
        }
        .clinic-section {
          padding: 40px 20px;
        }
        .clinic-sec-head {
          text-align: center;
          max-width: 580px;
          margin: 0 auto 24px;
        }
        .clinic-sec-head h2 {
          font-size: clamp(1.35rem, 2.6vw, 1.65rem);
          margin-bottom: 6px;
        }
        .clinic-sec-head p {
          font-size: 0.9rem;
          line-height: 1.55;
          color: #64748b;
        }
        .clinic-services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .clinic-service-card {
          background: #ffffff;
          border: 1.5px solid #e2e8f0;
          border-radius: 16px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease;
        }
        .clinic-service-card:hover,
        .clinic-service-card.selected {
          transform: translateY(-3px);
          border-color: #0284c7;
          box-shadow: 0 12px 24px rgba(2, 132, 199, 0.12);
        }
        .clinic-service-card h3 {
          font-size: 1.08rem;
          margin: 10px 0 6px;
        }
        .clinic-service-card p {
          font-size: 0.88rem;
          line-height: 1.55;
          color: #64748b;
          margin-bottom: 16px;
        }
        .clinic-select-btn {
          background: #f0f9ff;
          color: #0369a1;
          border: 1px solid #bae6fd;
          padding: 10px 14px;
          border-radius: 10px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 700;
          font-size: 0.84rem;
          cursor: pointer;
          width: 100%;
        }
        .clinic-service-card.selected .clinic-select-btn {
          background: #0284c7;
          color: #ffffff;
          border-color: #0284c7;
        }
        .clinic-booking-box {
          margin-top: 20px;
          background: #ffffff;
          border: 1px solid #cbd5e1;
          border-radius: 16px;
          padding: 18px 20px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
        }
        .clinic-steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .clinic-step-card {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 18px 20px;
        }
        .clinic-step-badge {
          display: inline-block;
          background: #e0f2fe;
          color: #0369a1;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 800;
          font-size: 0.75rem;
          padding: 4px 10px;
          border-radius: 999px;
          margin-bottom: 8px;
        }
        .clinic-step-card h4 {
          font-size: 1rem;
          margin-bottom: 6px;
        }
        .clinic-step-card p {
          font-size: 0.86rem;
          line-height: 1.52;
          color: #64748b;
        }
        .clinic-info-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-top: 20px;
        }
        .clinic-info-box {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 16px 18px;
        }
        .clinic-info-box strong {
          display: block;
          font-size: 0.9rem;
          color: #0f172a;
          margin-bottom: 4px;
        }
        .clinic-info-box span {
          font-size: 0.84rem;
          color: #64748b;
          line-height: 1.45;
          display: block;
        }
        .clinic-reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 18px;
        }
        .clinic-review {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 16px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
        }
        .clinic-stars { color: #f59e0b; font-size: 0.92rem; margin-bottom: 8px; }
        .clinic-review p { font-size: 0.88rem; line-height: 1.58; color: #334155; margin-bottom: 12px; font-style: italic; }
        .clinic-review strong { font-size: 0.85rem; color: #0f172a; }
        .clinic-footer {
          background: #0f172a;
          color: #94a3b8;
          padding: 22px 20px;
          text-align: center;
          font-size: 0.82rem;
          line-height: 1.5;
        }

        @media (max-width: 820px) {
          .clinic-hero,
          .clinic-services-grid,
          .clinic-steps-grid,
          .clinic-info-grid,
          .clinic-reviews-grid {
            grid-template-columns: 1fr;
          }
          .clinic-nav { display: none; }
        }
        .mobile-view .clinic-topbar {
          padding: 10px 14px;
          gap: 8px;
        }
        .mobile-view .clinic-brand {
          font-size: 0.92rem;
          gap: 6px;
        }
        .mobile-view .clinic-topbar .clinic-btn-wa {
          padding: 8px 11px;
          font-size: 0.75rem;
          white-space: nowrap;
        }
        .mobile-view .clinic-nav { display: none; }
        .mobile-view .clinic-hero-wrap { padding: 24px 16px; }
        .mobile-view .clinic-hero {
          grid-template-columns: 1fr;
          gap: 20px;
        }
        .mobile-view .clinic-hero h1 { font-size: 1.48rem; }
        .mobile-view .clinic-actions { flex-direction: column; }
        .mobile-view .clinic-actions a { width: 100%; }
        .mobile-view .clinic-photo-card img { height: 185px; }
        .mobile-view .clinic-section { padding: 28px 16px; }
        .mobile-view .clinic-services-grid,
        .mobile-view .clinic-steps-grid,
        .mobile-view .clinic-info-grid,
        .mobile-view .clinic-reviews-grid {
          grid-template-columns: 1fr;
          gap: 14px;
        }
        .mobile-view .clinic-booking-box {
          flex-direction: column;
          align-items: stretch;
          text-align: center;
        }
        .mobile-view .clinic-booking-box .clinic-btn-wa { width: 100%; }
      `,
      renderHtml: () => `
        <div class="clinic-showcase">
          <div class="clinic-topbar-wrap">
            <div class="clinic-topbar">
              <div class="clinic-brand">
                <svg width="24" height="24" viewBox="0 0 28 28" fill="none" style="flex-shrink:0">
                  <rect width="28" height="28" rx="8" fill="#0284c7"/>
                  <path d="M9 9.5C9 7.8 10.4 6.5 12 6.5C13 6.5 13.6 7 14 7.5C14.4 7 15 6.5 16 6.5C17.6 6.5 19 7.8 19 9.5C19 12.2 17.5 14.5 16.7 19.2C16.5 20.3 15.8 21.5 14.9 21.5C14.2 21.5 14 17.8 14 17.8C14 17.8 13.8 21.5 13.1 21.5C12.2 21.5 11.5 20.3 11.3 19.2C10.5 14.5 9 12.2 9 9.5Z" fill="#ffffff"/>
                </svg>
                <span>Sorriso &amp; Saúde</span>
              </div>
              <div class="clinic-nav">
                <a href="#clinicTratamentos">Tratamentos</a>
                <a href="#clinicComoFunciona">Como Funciona</a>
                <a href="#clinicAvaliacoes">Avaliações</a>
              </div>
              <a href="https://wa.me/${WHATSAPP_NUMBER}?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20na%20Clínica%20Sorriso%20%26%20Saúde." target="_blank" rel="noopener noreferrer" class="clinic-btn-wa">
                Agendar no WhatsApp
              </a>
            </div>
          </div>

          <section class="clinic-hero-wrap">
            <div class="clinic-inner clinic-hero">
              <div>
                <div class="clinic-tag">✦ Odontologia Acolhedora • Sem Dor</div>
                <h1>Seu sorriso tratado com cuidado, estética e confiança</h1>
                <p>Ambiente tranquilo, explicação clara desde a primeira consulta e agendamento direto no WhatsApp no melhor horário para você.</p>
                <div class="clinic-actions">
                  <a href="https://wa.me/${WHATSAPP_NUMBER}?text=Olá!%20Quero%20agendar%20minha%20avaliação%20odontológica%20na%20Clínica%20Sorriso%20%26%20Saúde." target="_blank" rel="noopener noreferrer" class="clinic-btn-wa">
                    Marcar Avaliação no WhatsApp
                  </a>
                  <a href="#clinicTratamentos" class="clinic-btn-outline">Ver Tratamentos</a>
                </div>
                <div class="clinic-trust-row">
                  <span>✓ +1.500 sorrisos atendidos</span>
                  <span>✓ Avaliação detalhada</span>
                  <span>✓ Condições facilitadas</span>
                </div>
              </div>

              <div class="clinic-visual-stack">
                <div class="clinic-photo-card">
                  <img src="https://static.wixstatic.com/media/410d31_a6a6972f292d4c699d3c58a5aa29f6ee~mv2.jpg/v1/fit/w_2500,h_1330,al_c/410d31_a6a6972f292d4c699d3c58a5aa29f6ee~mv2.jpg" alt="Recepção moderna e acolhedora da Clínica Sorriso e Saúde" />
                  <div class="clinic-photo-caption">Recepção planejada para transmitir calma desde a chegada</div>
                </div>

                <div class="clinic-art-strip">
                  <svg width="46" height="46" viewBox="0 0 64 64" fill="none" style="flex-shrink:0">
                    <circle cx="32" cy="32" r="30" fill="#e0f2fe"/>
                    <path d="M18 34C22 44 42 44 46 34" stroke="#0284c7" stroke-width="4" stroke-linecap="round"/>
                    <circle cx="23" cy="25" r="3" fill="#0369a1"/>
                    <circle cx="41" cy="25" r="3" fill="#0369a1"/>
                    <path d="M48 14L50 19L55 21L50 23L48 28L46 23L41 21L46 19L48 14Z" fill="#0d9488"/>
                  </svg>
                  <div>
                    <strong>Odontologia com linguagem simples</strong>
                    <span>Você entende cada etapa do tratamento sem termos difíceis.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="clinic-section" id="clinicTratamentos">
            <div class="clinic-inner">
              <div class="clinic-sec-head">
                <h2>Especialidades em destaque</h2>
                <p>Toque em um tratamento para selecionar e abrir o agendamento direto no WhatsApp.</p>
              </div>

              <div class="clinic-services-grid">
                <div class="clinic-service-card selected" data-treatment="Clareamento Dental">
                  <div>
                    <span style="font-size:1.5rem">✨</span>
                    <h3>Clareamento Dental</h3>
                    <p>Mais brilho e harmonia para o sorriso com protocolo seguro e foco no conforto.</p>
                  </div>
                  <button type="button" class="clinic-select-btn">Selecionar Clareamento</button>
                </div>

                <div class="clinic-service-card" data-treatment="Implantes e Próteses">
                  <div>
                    <span style="font-size:1.5rem">🦷</span>
                    <h3>Implantes e Próteses</h3>
                    <p>Segurança ao mastigar e estética natural com planejamento detalhado.</p>
                  </div>
                  <button type="button" class="clinic-select-btn">Selecionar Implantes</button>
                </div>

                <div class="clinic-service-card" data-treatment="Ortodontia e Alinhadores">
                  <div>
                    <span style="font-size:1.5rem">😁</span>
                    <h3>Ortodontia e Alinhadores</h3>
                    <p>Alinhamento dental com acompanhamento próximo e opções discretas.</p>
                  </div>
                  <button type="button" class="clinic-select-btn">Selecionar Ortodontia</button>
                </div>
              </div>

              <div class="clinic-booking-box">
                <div>
                  <small style="color:#0284c7;font-weight:700;text-transform:uppercase;font-size:0.72rem">Tratamento selecionado</small>
                  <h4 id="selectedTreatmentLabel" style="font-size:1.05rem;margin-top:3px">Clareamento Dental</h4>
                </div>
                <a id="clinicBookingWhatsapp" href="https://wa.me/${WHATSAPP_NUMBER}?text=Olá!%20Gostaria%20de%20agendar%20uma%20avaliação%20para%20Clareamento%20Dental%20na%20Clínica%20Sorriso%20%26%20Saúde." target="_blank" rel="noopener noreferrer" class="clinic-btn-wa">
                  Agendar Clareamento no WhatsApp →
                </a>
              </div>
            </div>
          </section>

          <section class="clinic-section" id="clinicComoFunciona" style="background:#f1f5f9">
            <div class="clinic-inner">
              <div class="clinic-sec-head">
                <h2>Como funciona sua primeira visita</h2>
                <p>Passo a passo simples, sem burocracia e com orientação clara do início ao fim.</p>
              </div>

              <div class="clinic-steps-grid">
                <div class="clinic-step-card">
                  <span class="clinic-step-badge">Passo 01</span>
                  <h4>Escolha no WhatsApp</h4>
                  <p>Você combina o melhor dia e horário direto com a recepção, sem fila telefônica.</p>
                </div>
                <div class="clinic-step-card">
                  <span class="clinic-step-badge">Passo 02</span>
                  <h4>Avaliação sem pressa</h4>
                  <p>Ouvimos o que te incomoda, avaliamos com calma e explicamos tudo de forma acessível.</p>
                </div>
                <div class="clinic-step-card">
                  <span class="clinic-step-badge">Passo 03</span>
                  <h4>Plano transparente</h4>
                  <p>Você recebe as opções de tratamento com prazos e condições claras antes de decidir.</p>
                </div>
              </div>

              <div class="clinic-info-grid">
                <div class="clinic-info-box">
                  <strong>🕒 Horário de Atendimento</strong>
                  <span>Seg. a Sex.: 08h às 19h • Sáb.: 08h às 12h</span>
                </div>
                <div class="clinic-info-box">
                  <strong>📍 Localização</strong>
                  <span>Av. Principal, 450 — Centro (fácil acesso)</span>
                </div>
                <div class="clinic-info-box">
                  <strong>💬 Dúvidas ou Urgências</strong>
                  <span>Atendimento ágil direto pelo WhatsApp</span>
                </div>
              </div>
            </div>
          </section>

          <section class="clinic-section" id="clinicAvaliacoes">
            <div class="clinic-inner">
              <div class="clinic-sec-head">
                <h2>O que os pacientes comentam</h2>
                <p>Experiências reais de quem já cuidou do sorriso com a equipe.</p>
              </div>
              <div class="clinic-reviews-grid">
                <div class="clinic-review">
                  <div>
                    <div class="clinic-stars">★★★★★</div>
                    <p>"Eu tinha receio de ir ao dentista, mas fui atendida com muita paciência desde o WhatsApp."</p>
                  </div>
                  <strong>— Mariana Andrade</strong>
                </div>
                <div class="clinic-review">
                  <div>
                    <div class="clinic-stars">★★★★★</div>
                    <p>"Consultório super limpo, pontual e tudo explicado de forma bem clara."</p>
                  </div>
                  <strong>— Ricardo Mendes</strong>
                </div>
                <div class="clinic-review">
                  <div>
                    <div class="clinic-stars">★★★★★</div>
                    <p>"Prático para marcar consulta e excelente cuidado com toda a família."</p>
                  </div>
                  <strong>— Fernanda Costa</strong>
                </div>
              </div>
            </div>
          </section>

          <div class="clinic-footer">
            <strong>Clínica Sorriso &amp; Saúde</strong> • Demonstração mobile-first por DevSites Digital
          </div>
        </div>
      `,
      afterRender: (container) => {
        const cards = container.querySelectorAll('.clinic-service-card');
        const label = container.querySelector('#selectedTreatmentLabel');
        const waBtn = container.querySelector('#clinicBookingWhatsapp');

        cards.forEach((card) => {
          card.addEventListener('click', () => {
            cards.forEach((c) => c.classList.remove('selected'));
            card.classList.add('selected');
            const treatment = card.getAttribute('data-treatment');
            label.textContent = treatment;
            const msg = encodeURIComponent(
              `Olá! Gostaria de agendar uma avaliação para ${treatment} na Clínica Sorriso & Saúde.`
            );
            waBtn.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
            waBtn.textContent = `Agendar ${treatment.split(' ')[0]} no WhatsApp →`;
          });
        });
      }
    },

    hamburgueria: {
      title: 'Brutus Burger Artesanal',
      styles: `
        .burger-showcase {
          background: #120f0e;
          color: #e7e5e4;
          min-height: 100%;
          width: 100%;
          overflow-x: hidden;
          font-family: 'Inter', sans-serif;
        }
        .burger-showcase *,
        .burger-showcase *::before,
        .burger-showcase *::after {
          box-sizing: border-box;
          min-width: 0;
        }
        .burger-showcase h1,
        .burger-showcase h2,
        .burger-showcase h3,
        .burger-showcase h4 {
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #ffffff;
          overflow-wrap: break-word;
        }
        .burger-inner {
          max-width: 1120px;
          margin: 0 auto;
          width: 100%;
        }
        .burger-topbar-wrap {
          background: rgba(18, 15, 14, 0.96);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid #2c2421;
          position: sticky;
          top: 0;
          z-index: 10;
        }
        .burger-topbar {
          max-width: 1120px;
          margin: 0 auto;
          padding: 12px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
        }
        .burger-logo {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 800;
          font-size: 1.08rem;
          color: #ffffff;
          white-space: nowrap;
        }
        .burger-logo span { color: #fb923c; }
        .burger-btn-orange {
          background: #ea580c;
          color: #ffffff;
          padding: 10px 16px;
          border-radius: 10px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 700;
          font-size: 0.85rem;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
        }
        .burger-btn-orange:hover { background: #c2410c; }
        .burger-hero-wrap {
          padding: 36px 20px;
          background: radial-gradient(circle at 75% 20%, rgba(234, 88, 12, 0.25) 0%, #120f0e 65%);
        }
        .burger-hero {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 32px;
          align-items: center;
        }
        .burger-pill {
          display: inline-block;
          background: rgba(34, 197, 94, 0.14);
          border: 1px solid rgba(34, 197, 94, 0.4);
          color: #4ade80;
          font-size: 0.76rem;
          font-weight: 700;
          padding: 6px 12px;
          border-radius: 999px;
          margin-bottom: 14px;
        }
        .burger-hero h1 {
          font-size: clamp(1.55rem, 3vw, 2.4rem);
          line-height: 1.18;
          margin-bottom: 12px;
        }
        .burger-hero p {
          color: #a8a29e;
          font-size: 0.95rem;
          line-height: 1.6;
          margin-bottom: 20px;
        }
        .burger-photo-box {
          position: relative;
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid #382e2a;
          box-shadow: 0 18px 40px rgba(0, 0, 0, 0.5);
        }
        .burger-photo-box img {
          width: 100%;
          height: 225px;
          object-fit: cover;
          display: block;
        }
        .burger-svg-badge {
          margin-top: 12px;
          background: #1d1816;
          border: 1px solid #332a26;
          border-radius: 14px;
          padding: 12px 14px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .burger-section {
          padding: 40px 20px;
        }
        .burger-sec-head {
          text-align: center;
          max-width: 580px;
          margin: 0 auto 20px;
        }
        .burger-sec-head h2 { font-size: clamp(1.35rem, 2.6vw, 1.65rem); margin-bottom: 6px; }
        .burger-sec-head p { color: #a8a29e; font-size: 0.9rem; line-height: 1.55; }
        .burger-filters {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 22px;
        }
        .burger-filter-btn {
          background: #1d1816;
          color: #d6d3d1;
          border: 1px solid #332a26;
          padding: 9px 15px;
          border-radius: 999px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 700;
          font-size: 0.82rem;
          cursor: pointer;
        }
        .burger-filter-btn.active {
          background: #ea580c;
          border-color: #ea580c;
          color: #ffffff;
        }
        .burger-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 18px;
        }
        .burger-item {
          background: #1d1816;
          border: 1px solid #332a26;
          border-radius: 16px;
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          transition: border-color 0.2s, transform 0.2s;
        }
        .burger-item:hover { border-color: rgba(251, 146, 60, 0.5); transform: translateY(-2px); }
        .burger-item.is-hidden { display: none; }
        .burger-item-head {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 10px;
          margin-bottom: 8px;
        }
        .burger-item-head h3 { font-size: 1.08rem; }
        .burger-price {
          background: rgba(251, 146, 60, 0.16);
          color: #fb923c;
          font-weight: 800;
          font-size: 0.86rem;
          padding: 4px 9px;
          border-radius: 8px;
          white-space: nowrap;
        }
        .burger-item p {
          color: #a8a29e;
          font-size: 0.88rem;
          line-height: 1.55;
          margin-bottom: 16px;
        }
        .burger-add-btn {
          background: #22c55e;
          color: #052e16;
          border: none;
          border-radius: 10px;
          padding: 11px 14px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-weight: 800;
          font-size: 0.84rem;
          cursor: pointer;
          width: 100%;
          transition: background-color 0.2s ease, transform 0.2s ease;
          text-align: center;
        }
        .burger-add-btn:hover { background: #4ade80; transform: translateY(-1px); }
        .burger-cart-bar {
          margin-top: 22px;
          background: #1d1816;
          border: 1.5px solid #ea580c;
          border-radius: 16px;
          padding: 18px 20px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 14px;
        }
        .burger-perks-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          margin-top: 24px;
        }
        .burger-perk-box {
          background: #1d1816;
          border: 1px solid #332a26;
          border-radius: 14px;
          padding: 16px 18px;
        }
        .burger-perk-box strong {
          display: block;
          font-size: 0.9rem;
          color: #ffffff;
          margin-bottom: 4px;
        }
        .burger-perk-box span {
          font-size: 0.83rem;
          color: #a8a29e;
          line-height: 1.45;
          display: block;
        }
        .burger-footer {
          background: #0b0908;
          color: #78716c;
          padding: 22px 20px;
          text-align: center;
          font-size: 0.82rem;
          line-height: 1.5;
          border-top: 1px solid #231d1b;
        }

        @media (max-width: 820px) {
          .burger-hero,
          .burger-grid,
          .burger-perks-grid {
            grid-template-columns: 1fr;
          }
        }
        .mobile-view .burger-topbar {
          padding: 10px 14px;
        }
        .mobile-view .burger-logo { font-size: 0.95rem; }
        .mobile-view .burger-btn-orange {
          padding: 8px 12px;
          font-size: 0.78rem;
        }
        .mobile-view .burger-hero-wrap { padding: 24px 16px; }
        .mobile-view .burger-hero {
          grid-template-columns: 1fr;
          gap: 20px;
        }
        .mobile-view .burger-hero h1 { font-size: 1.48rem; }
        .mobile-view .burger-hero .burger-btn-orange { width: 100%; }
        .mobile-view .burger-photo-box img { height: 185px; }
        .mobile-view .burger-section { padding: 28px 16px; }
        .mobile-view .burger-grid,
        .mobile-view .burger-perks-grid {
          grid-template-columns: 1fr;
          gap: 14px;
        }
        .mobile-view .burger-cart-bar {
          flex-direction: column;
          align-items: stretch;
          text-align: center;
        }
        .mobile-view .burger-cart-bar a { width: 100%; }
      `,
      renderHtml: () => `
        <div class="burger-showcase">
          <div class="burger-topbar-wrap">
            <div class="burger-topbar">
              <div class="burger-logo">🍔 BRUTUS<span>BURGER</span></div>
              <a href="#burgerCardapio" class="burger-btn-orange">Ver Cardápio</a>
            </div>
          </div>

          <section class="burger-hero-wrap">
            <div class="burger-inner burger-hero">
              <div>
                <div class="burger-pill">🔥 Direto no WhatsApp • Sem taxas de app</div>
                <h1>Hambúrguer artesanal suculento feito na brasa</h1>
                <p>Cardápio rápido, visual que dá água na boca e botão que já monta seu pedido pronto para mandar no WhatsApp.</p>
                <a href="#burgerCardapio" class="burger-btn-orange">Montar Meu Pedido</a>
              </div>

              <div>
                <div class="burger-photo-box">
                  <img src="https://www.montaencanta.com.br/wp-content/uploads/2014/09/hamburgue.jpg" alt="Hambúrguer artesanal suculento servido em prato" />
                </div>
                <div class="burger-svg-badge">
                  <svg width="44" height="44" viewBox="0 0 64 64" fill="none" style="flex-shrink:0">
                    <rect width="64" height="64" rx="14" fill="#291d18"/>
                    <path d="M16 27C16 19 23 14 32 14C41 14 48 19 48 27H16Z" fill="#f59e0b"/>
                    <rect x="14" y="30" width="36" height="6" rx="3" fill="#22c55e"/>
                    <rect x="15" y="37" width="34" height="8" rx="4" fill="#7c2d12"/>
                    <path d="M16 48H48C48 52 43 55 32 55C21 55 16 52 16 48Z" fill="#d97706"/>
                  </svg>
                  <div>
                    <strong style="display:block;font-size:0.86rem;color:#fff">Blend artesanal + pão selado</strong>
                    <span style="font-size:0.78rem;color:#a8a29e;display:block;line-height:1.4">Toque nos itens abaixo para montar o pedido.</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section class="burger-section" id="burgerCardapio">
            <div class="burger-inner">
              <div class="burger-sec-head">
                <h2>Cardápio Interativo</h2>
                <p>Filtre por categoria ou toque em adicionar para montar seu pedido.</p>
              </div>

              <div class="burger-filters">
                <button type="button" class="burger-filter-btn active" data-filter="todos">Todos</button>
                <button type="button" class="burger-filter-btn" data-filter="burgers">Burgers</button>
                <button type="button" class="burger-filter-btn" data-filter="combos">Combos</button>
              </div>

              <div class="burger-grid">
                <div class="burger-item" data-cat="burgers" data-name="Brutus Clássico" data-price="26.90">
                  <div>
                    <div class="burger-item-head">
                      <h3>Brutus Clássico</h3>
                      <span class="burger-price">R$ 26,90</span>
                    </div>
                    <p>Pão brioche selado na manteiga, blend 160g na brasa, cheddar cremoso, alface, tomate e molho especial.</p>
                  </div>
                  <button type="button" class="burger-add-btn">+ Adicionar ao Pedido</button>
                </div>

                <div class="burger-item" data-cat="burgers" data-name="Brutus Bacon BBQ" data-price="31.90">
                  <div>
                    <div class="burger-item-head">
                      <h3>Brutus Bacon BBQ</h3>
                      <span class="burger-price">R$ 31,90</span>
                    </div>
                    <p>Blend 160g, duplo cheddar, bacon defumado crocante, cebola caramelizada e barbecue artesanal.</p>
                  </div>
                  <button type="button" class="burger-add-btn">+ Adicionar ao Pedido</button>
                </div>

                <div class="burger-item" data-cat="burgers" data-name="Duplo Smash Supremo" data-price="34.90">
                  <div>
                    <div class="burger-item-head">
                      <h3>Duplo Smash Supremo</h3>
                      <span class="burger-price">R$ 34,90</span>
                    </div>
                    <p>Dois smash burgers 100g com crosta dourada, queijo prato duplo, picles e maionese defumada.</p>
                  </div>
                  <button type="button" class="burger-add-btn">+ Adicionar ao Pedido</button>
                </div>

                <div class="burger-item" data-cat="combos" data-name="Combo Casal na Brasa" data-price="64.90">
                  <div>
                    <div class="burger-item-head">
                      <h3>Combo Casal na Brasa</h3>
                      <span class="burger-price">R$ 64,90</span>
                    </div>
                    <p>2 Brutus Clássicos + porção de batata frita crocante + 2 bebidas geladas à escolha.</p>
                  </div>
                  <button type="button" class="burger-add-btn">+ Adicionar ao Pedido</button>
                </div>

                <div class="burger-item" data-cat="combos" data-name="Combo Família" data-price="84.90">
                  <div>
                    <div class="burger-item-head">
                      <h3>Combo Família</h3>
                      <span class="burger-price">R$ 84,90</span>
                    </div>
                    <p>3 Brutus Clássicos + batata frita crocante com cheddar e bacon + refrigerante 2L.</p>
                  </div>
                  <button type="button" class="burger-add-btn">+ Adicionar ao Pedido</button>
                </div>

                <div class="burger-item" data-cat="combos" data-name="Batata Cheddar & Bacon" data-price="22.90">
                  <div>
                    <div class="burger-item-head">
                      <h3>Batata Cheddar &amp; Bacon</h3>
                      <span class="burger-price">R$ 22,90</span>
                    </div>
                    <p>Porção caprichada de batatas douradas por fora e macias por dentro, com cheddar e farofa de bacon.</p>
                  </div>
                  <button type="button" class="burger-add-btn">+ Adicionar ao Pedido</button>
                </div>
              </div>

              <div class="burger-cart-bar">
                <div>
                  <small style="color:#fb923c;font-weight:700;text-transform:uppercase;font-size:0.72rem">Resumo do Pedido</small>
                  <div id="burgerCartSummary" style="font-size:0.9rem;font-weight:600;color:#fff;margin-top:3px;line-height:1.45">
                    Nenhum item adicionado ainda (toque em um item acima)
                  </div>
                </div>
                <a id="burgerSendWhatsapp" href="https://wa.me/${WHATSAPP_NUMBER}?text=Olá!%20Gostaria%20de%20fazer%20um%20pedido%20no%20Brutus%20Burger." target="_blank" rel="noopener noreferrer" class="burger-add-btn" style="width:auto;padding:12px 18px;text-decoration:none">
                  Enviar Pedido no WhatsApp →
                </a>
              </div>

              <div class="burger-perks-grid">
                <div class="burger-perk-box">
                  <strong>🛵 Entrega Rápida</strong>
                  <span>Média de 35 a 50 minutos bem embalado para chegar quentinho.</span>
                </div>
                <div class="burger-perk-box">
                  <strong>⏰ Horário de Funcionamento</strong>
                  <span>Terça a Domingo, das 18h30 às 23h30.</span>
                </div>
                <div class="burger-perk-box">
                  <strong>📍 Retirada no Balcão</strong>
                  <span>Rua das Palmeiras, 120 — sem fila e sem taxa extra.</span>
                </div>
              </div>
            </div>
          </section>

          <div class="burger-footer">
            <strong>Brutus Burger Artesanal</strong> • Demonstração mobile-first por DevSites Digital
          </div>
        </div>
      `,
      afterRender: (container) => {
        const filterBtns = container.querySelectorAll('.burger-filter-btn');
        const items = container.querySelectorAll('.burger-item');
        const addBtns = container.querySelectorAll('.burger-add-btn');
        const summaryEl = container.querySelector('#burgerCartSummary');
        const sendWaEl = container.querySelector('#burgerSendWhatsapp');
        const cart = [];

        filterBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            filterBtns.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const filter = btn.getAttribute('data-filter');
            items.forEach((item) => {
              const cat = item.getAttribute('data-cat');
              item.classList.toggle('is-hidden', filter !== 'todos' && filter !== cat);
            });
          });
        });

        const updateCart = () => {
          if (cart.length === 0) {
            summaryEl.textContent = 'Nenhum item adicionado ainda (toque em um item acima)';
            sendWaEl.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Olá! Gostaria de fazer um pedido no Brutus Burger.')}`;
            return;
          }
          const total = cart.reduce((acc, item) => acc + item.price, 0);
          const counts = {};
          cart.forEach((item) => {
            counts[item.name] = (counts[item.name] || 0) + 1;
          });
          const parts = Object.entries(counts).map(([name, qty]) => `${qty}x ${name}`);
          summaryEl.textContent = `${parts.join(' + ')} — Total: R$ ${total.toFixed(2).replace('.', ',')}`;
          const msg = encodeURIComponent(
            `Olá! Quero pedir no Brutus Burger:\n• ${parts.join('\n• ')}\nTotal estimado: R$ ${total.toFixed(2).replace('.', ',')}`
          );
          sendWaEl.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`;
        };

        addBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const card = btn.closest('.burger-item');
            if (!card) return;
            cart.push({
              name: card.getAttribute('data-name'),
              price: parseFloat(card.getAttribute('data-price'))
            });
            updateCart();
          });
        });
      }
    }
  };

  // Controle do Modal Visualizador
  const demoModal = document.getElementById('demoModal');
  const demoModalName = document.getElementById('demoModalName');
  const closeDemoModal = document.getElementById('closeDemoModal');
  const demoFrameWrapper = document.getElementById('demoFrameWrapper');
  const deviceBtns = document.querySelectorAll('.device-btn');

  let demoStage = document.getElementById('demoStage');
  let demoStyleTag = document.getElementById('demoDynamicStyle');

  if (demoFrameWrapper && !demoStage) {
    demoFrameWrapper.innerHTML = `
      <style id="demoDynamicStyle"></style>
      <div id="demoStage" style="width:100%;height:100%;overflow-y:auto;overflow-x:hidden;"></div>
    `;
    demoStage = document.getElementById('demoStage');
    demoStyleTag = document.getElementById('demoDynamicStyle');
  }

  document.querySelectorAll('.open-demo-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-demo');
      const selected = demoConfig[key];
      if (!selected || !demoStage || !demoStyleTag) return;

      demoModalName.textContent = selected.title;
      demoStyleTag.textContent = selected.styles;
      demoStage.innerHTML = selected.renderHtml();

      if (typeof selected.afterRender === 'function') {
        selected.afterRender(demoStage);
      }

      demoModal.classList.add('open');
      demoModal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  if (closeDemoModal) {
    closeDemoModal.addEventListener('click', () => {
      demoModal.classList.remove('open');
      demoModal.setAttribute('aria-hidden', 'true');
      if (demoStage) demoStage.innerHTML = '';
      if (demoStyleTag) demoStyleTag.textContent = '';
      document.body.style.overflow = '';
    });
  }

  deviceBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      deviceBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-device');
      if (demoFrameWrapper) {
        demoFrameWrapper.classList.toggle('mobile-view', mode === 'mobile');
      }
    });
  });

 // =========================================================
  // 5. ENVIO COM ESCOLHA: WHATSAPP OU E-MAIL
  // =========================================================
  const form = document.getElementById('briefingForm');
  const feedback = document.getElementById('formFeedback');
  const submitBtn = document.getElementById('submitBtn');

  if (form && feedback && submitBtn) {
    let canalEscolhido = 'whatsapp';

    // Se houver botões com data-canal="whatsapp" ou data-canal="email" dentro do form, captura qual foi clicado
    form.querySelectorAll('[data-canal]').forEach((btnCanal) => {
      btnCanal.addEventListener('click', () => {
        canalEscolhido = btnCanal.getAttribute('data-canal') || 'whatsapp';
      });
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nome = document.getElementById('nome')?.value.trim() || '';
      const empresa = document.getElementById('empresa')?.value.trim() || '';
      const whatsapp = document.getElementById('whatsapp')?.value.trim() || '';
      const nicho = document.getElementById('nicho')?.value.trim() || '';
      const localizacao = document.getElementById('localizacao')?.value.trim() || '';
      const servicos = document.getElementById('servicos')?.value.trim() || '';
      const materiais = document.getElementById('materiais')?.value || '';
      const extras = document.getElementById('extras')?.value.trim() || '';

      const canalSelect = document.getElementById('canalEnvio')?.value;
      const canalFinal = canalSelect || canalEscolhido || 'whatsapp';

      const textoLimpo =
        `Olá! Preenchi o formulário do portfólio:\n\n` +
        `• Nome: ${nome}\n` +
        `• Empresa: ${empresa}\n` +
        `• WhatsApp: ${whatsapp}\n` +
        `• Ramo: ${nicho}\n` +
        `• Cidade: ${localizacao}\n` +
        `• O que oferece: ${servicos}\n` +
        `• Materiais: ${materiais}` +
        (extras ? `\n• Obs/Insta: ${extras}` : '');

      const linkWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(textoLimpo)}`;
      const assuntoEmail = encodeURIComponent(`Novo Orçamento de Site: ${empresa || nome}`);
      const corpoEmail = encodeURIComponent(textoLimpo);
      const linkMailto = `mailto:devsites.digital@gmail.com?subject=${assuntoEmail}&body=${corpoEmail}`;

      if (canalFinal === 'whatsapp') {
        feedback.className = 'form-feedback success';
        feedback.innerHTML = `
          <strong>✅ Tudo pronto para o WhatsApp!</strong><br>
          Se não abriu automaticamente, clique no botão abaixo para enviar agora:<br>
          <a href="${linkWhatsApp}" target="_blank" rel="noopener noreferrer" class="fallback-wa-btn">
            Abrir WhatsApp com Resumo →
          </a>
        `;
        window.open(linkWhatsApp, '_blank', 'noopener,noreferrer');
        return;
      }

      // Fluxo escolhido: E-mail
      submitBtn.disabled = true;
      submitBtn.textContent = 'Enviando por e-mail...';
      feedback.className = 'form-feedback info';
      feedback.textContent = 'Tentando enviar para o e-mail, aguarde até 4 segundos...';

      const formData = new FormData(form);
      formData.append('_subject', `Novo Orçamento de Site: ${empresa} (${nome})`);
      formData.append('_captcha', 'false');

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 4000);

      try {
        const response = await fetch('https://formsubmit.co/ajax/devsites.digital@gmail.com', {
          method: 'POST',
          headers: { Accept: 'application/json' },
          body: formData,
          signal: controller.signal
        });

        clearTimeout(timeoutId);
        const result = await response.json();

        if (response.ok && (result.success === 'true' || result.success === true)) {
          feedback.className = 'form-feedback success';
          feedback.innerHTML = `
            <strong>✅ E-mail enviado com sucesso!</strong><br>
            Recebi os dados da <strong>${empresa || nome}</strong> e entrarei em contato em breve.<br>
            <a href="${linkWhatsApp}" target="_blank" rel="noopener noreferrer" class="fallback-wa-btn">
              Se quiser, chame também no WhatsApp →
            </a>
          `;
          form.reset();
        } else {
          throw new Error('FormSubmit não confirmou o envio');
        }
      } catch (err) {
        clearTimeout(timeoutId);
        feedback.className = 'form-feedback warning';
        feedback.innerHTML = `
          <strong>O envio automático por e-mail não concluiu agora</strong> (geralmente porque o FormSubmit ainda não foi ativado no e-mail ou está em teste local).<br>
          Você pode abrir seu aplicativo de e-mail ou mandar direto pelo WhatsApp:<br>
          <a href="${linkMailto}" class="fallback-wa-btn">Abrir Meu E-mail Preenchido</a>
          <a href="${linkWhatsApp}" target="_blank" rel="noopener noreferrer" class="fallback-wa-btn">
            Enviar pelo WhatsApp →
          </a>
        `;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Enviar Informações e Solicitar Contato';
        canalEscolhido = 'whatsapp';
      }
    });
  }
});