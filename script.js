<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Inovação John Deere 2026 | A Nova Era do Agronegócio</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <header class="accessibility-bar">
        <div class="container bar-content">
            <span class="brand-text">John Deere <strong>Futuro</strong></span>
            <div class="acc-controls">
                <button id="btn-font-decrease" aria-label="Diminuir fonte">A-</button>
                <button id="btn-font-increase" aria-label="Aumentar fonte">A+</button>
                <button id="btn-contrast" aria-label="Alternar alto contraste">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 2a10 10 0 0 0 0 20z"/></svg>
                    Contraste
                </button>
            </div>
        </div>
    </header>

    <section class="hero">
        <div class="container hero-grid">
            <div class="hero-text">
                <span class="badge">Lançamento Exclusivo 2026</span>
                <h1>A Revolução Autônoma Chegou ao Campo</h1>
                <p>Conheça a nova linha de maquinários John Deere 2026. Inteligência artificial integrada, conectividade via satélite global em tempo real e a máxima eficiência por hectare que sua operação exige.</p>
                <div class="cta-group">
                    <a href="#contato" class="btn btn-primary">Agendar Demonstração Privada</a>
                    <a href="#inovacoes" class="btn btn-secondary">Explorar Tecnologias</a>
                </div>
            </div>
            <div class="hero-image-placeholder">
                <div class="image-overlay">
                    <span>Nova Frota Inteligente 2026</span>
                </div>
            </div>
        </div>
    </section>

    <section id="inovacoes" class="features">
        <div class="container">
            <div class="section-header">
                <h2>O Que Há de Novo em 2026?</h2>
                <p>A engenharia de precisão redefinida para garantir a maior produtividade da história do agronegócio.</p>
            </div>
            <div class="features-grid">
                <div class="feature-card">
                    <div class="feature-icon">🤖</div>
                    <h3>Autonomia Nível 5</h3>
                    <p>Operação 100% sem operador com sensores LiDAR de última geração e mapeamento preditivo de solo em tempo real.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🔋</div>
                    <h3>Propulsão Híbrida EcoPower</h3>
                    <p>Redução de até 35% no consumo de combustível com motores de alto torque assistidos por células elétricas.</p>
                </div>
                <div class="feature-card">
                    <div class="feature-icon">🛰️</div>
                    <h3>Conexão Satelital Direta</h3>
                    <p>Esqueça os pontos cegos de internet. Sincronização imediata com a nuvem, mesmo nas regiões mais remotas do país.</p>
                </div>
            </div>
        </div>
    </section>

    <section class="carousel-section">
        <div class="container">
            <div class="section-header">
                <h2>Modelos Disponíveis para Encomenda</h2>
                <p>Tecnologia sob medida para o tamanho do seu desafio.</p>
            </div>
            <div class="carousel-wrapper">
                <div id="carousel-container" class="carousel-container">
                    </div>
                <div class="carousel-nav">
                    <button id="prev-slide" class="btn-nav" aria-label="Slide anterior">❮</button>
                    <button id="next-slide" class="btn-nav" aria-label="Próximo slide">❯</button>
                </div>
            </div>
        </div>
    </section>

    <section class="faq-section">
        <div class="container">
            <div class="section-header">
                <h2>Perguntas Frequentes</h2>
                <p>Esclareça suas dúvidas sobre a transição para a frota tecnológica 2026.</p>
            </div>
            <div id="faq-accordion" class="accordion">
                </div>
        </div>
    </section>

    <section id="contato" class="contact-section">
        <div class="container contact-grid">
            <div class="contact-info">
                <h2>Garanta Prioridade na Entrega da Sua Frota</h2>
                <p>A demanda para a safra 2026 já está aberta. Preencha os campos ao lado para receber o contato direto de um engenheiro de soluções John Deere e garanta as condições especiais de pré-lançamento.</p>
                <div class="scarcity-lock">
                    <span class="lock-icon">🔒</span>
                    <span>Apenas 40 cotas de importação direta disponíveis para este trimestre.</span>
                </div>
            </div>
            <div class="contact-form-container">
                <form id="lead-form" action="#" method="POST" class="contact-form">
                    <div class="form-group">
                        <label for="name">Nome Completo</label>
                        <input type="text" id="name" name="name" required placeholder="Ex: Roberto Silva">
                    </div>
                    <div class="form-group">
                        <label for="email">E-mail Corporativo</label>
                        <input type="email" id="email" name="email" required placeholder="Ex: roberto@fazenda.com.br">
                    </div>
                    <div class="form-group">
                        <label for="phone">Telefone / WhatsApp</label>
                        <input type="tel" id="phone" name="phone" required placeholder="Ex: (11) 99999-9999">
                    </div>
                    <div class="form-group">
                        <label for="hectares">Área Produtiva (Hectares)</label>
                        <select id="hectares" name="hectares" required>
                            <option value="" disabled selected>Selecione o tamanho</option>
                            <option value="ate-500">Até 500 ha</option>
                            <option value="500-2000">De 500 a 2.000 ha</option>
                            <option value="mais-2000">Acima de 2.000 ha</option>
                        </select>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">Solicitar Atendimento Exclusivo</button>
                </form>
            </div>
        </div>
    </section>

    <footer class="main-footer">
        <div class="container footer-content">
            <p>&copy; 2026 Distribuição Autorizada John Deere. Conteúdo desenvolvido para fins de apresentação tecnológica de novos maquinários.</p>
        </div>
    </footer>

    <script src="script.js"></script>
</body>
</html>