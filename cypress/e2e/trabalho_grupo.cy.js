import { faker } from '@faker-js/faker';

describe('Projeto de Automação - Automation Exercise', () => {
    
    // Dados globais para usar em testes de Login (TC2, TC3, etc)
    // DICA: Crie este usuário manualmente no site UMA VEZ para os testes de login funcionarem, 
    // ou rode o TC01 e anote os dados.
    const usuarioExistente = {
        email: 'aluno_uninassau_teste@teste.com',
        senha: '12345',
        nome: 'Aluno',
        sobrenome: 'Nassau'
    };

    beforeEach(() => {
        // Visita a página antes de cada teste
        cy.visit('https://automationexercise.com/');
    });

    it('TC01: Cadastrar Usuário (Com Faker)', () => {
        const nome = faker.person.firstName();
        const email = faker.internet.email();

        cy.contains('Signup / Login').click();
        cy.get('input[data-qa="signup-name"]').type(nome);
        cy.get('input[data-qa="signup-email"]').type(email);
        cy.get('button[data-qa="signup-button"]').click();

        cy.contains('Enter Account Information').should('be.visible');
        
        // Preenchendo formulário
        cy.get('input[id="id_gender1"]').check();
        cy.get('input[id="password"]').type('12345');
        cy.get('select[id="days"]').select('10');
        cy.get('select[id="months"]').select('May');
        cy.get('select[id="years"]').select('2000');
        
        cy.get('input[id="first_name"]').type(nome);
        cy.get('input[id="last_name"]').type('Teste');
        cy.get('input[id="address1"]').type('Rua da Uninassau');
        cy.get('select[id="country"]').select('Canada');
        cy.get('input[id="state"]').type('Pernambuco');
        cy.get('input[id="city"]').type('Recife');
        cy.get('input[id="zipcode"]').type('50000');
        cy.get('input[id="mobile_number"]').type('999999999');
        
        cy.get('button[data-qa="create-account"]').click();
        
        cy.get('h2[data-qa="account-created"]').should('have.text', 'Account Created!');
        cy.get('a[data-qa="continue-button"]').click();
        
        // Validação final: Logado como...
        cy.contains(`Logged in as ${nome}`).should('be.visible');
        
        // Opcional: Deletar conta para limpar (requisito comum do site)
        // cy.contains('Delete Account').click();
    });

    it('TC02: Login com usuário e senha corretos', () => {
        cy.contains('Signup / Login').click();
        cy.get('input[data-qa="login-email"]').type(usuarioExistente.email);
        cy.get('input[data-qa="login-password"]').type(usuarioExistente.senha);
        cy.get('button[data-qa="login-button"]').click();
        
        // Verifica se logou (troque 'Aluno' pelo nome do seu usuarioExistente)
        // Se der erro aqui, é porque você precisa criar o usuário manualmente antes!
        cy.contains(`Logged in as ${usuarioExistente.nome}`).should('be.visible');
    });

    it('TC03: Login com email ou senha incorretos', () => {
        cy.contains('Signup / Login').click();
        cy.get('input[data-qa="login-email"]').type(usuarioExistente.email);
        cy.get('input[data-qa="login-password"]').type('senhaerrada123'); // Senha errada
        cy.get('button[data-qa="login-button"]').click();

        cy.get('p[style="color: red;"]').should('contain', 'is incorrect');
    });

    it('TC04: Logout do usuário', () => {
        // Precisa logar primeiro
        cy.contains('Signup / Login').click();
        cy.get('input[data-qa="login-email"]').type(usuarioExistente.email);
        cy.get('input[data-qa="login-password"]').type(usuarioExistente.senha);
        cy.get('button[data-qa="login-button"]').click();
        
        cy.contains(`Logged in as ${usuarioExistente.nome}`).should('be.visible');
        
        // Ação de Logout
        cy.contains('Logout').click();
        cy.url().should('include', '/login');
    });

    it('TC05: Tentar cadastrar email já existente', () => {
        cy.contains('Signup / Login').click();
        cy.get('input[data-qa="signup-name"]').type('Teste Duplicado');
        cy.get('input[data-qa="signup-email"]').type(usuarioExistente.email); // Email já existe
        cy.get('button[data-qa="signup-button"]').click();

        cy.get('p[style="color: red;"]').should('contain', 'Email Address already exist!');
    });

    it('TC06: Formulário de Contato (Contact Us)', () => {
        cy.contains('Contact us').click();
        cy.get('h2.title').should('contain', 'Get In Touch');
        
        cy.get('[data-qa="name"]').type('Aluno Teste');
        cy.get('[data-qa="email"]').type('email@teste.com');
        cy.get('[data-qa="subject"]').type('Dúvida sobre projeto');
        cy.get('[data-qa="message"]').type('Mensagem de teste automatizado Cypress.');
        
        // Upload de arquivo é opcional se não tiver arquivo na pasta, mas o campo existe.
        // cy.get('input[name="upload_file"]').selectFile('caminho/do/arquivo.txt'); 
        
        cy.get('[data-qa="submit-button"]').click();
        
        // Lidar com o alerta do navegador (window:confirm)
        cy.on('window:confirm', () => true);
        
        cy.get('.status').should('have.text', 'Success! Your details have been submitted successfully.');
    });

    it('TC08: Verificar página de Produtos', () => {
        cy.contains('Products').click();
        cy.get('.features_items').should('be.visible');
        cy.url().should('include', '/products');
        
        // Clica no primeiro "View Product" da lista
        cy.get('.choose > a').first().click();
        
        // Verifica detalhes
        cy.url().should('include', '/product_details');
        cy.get('.product-information').should('be.visible');
    });

    it('TC09: Pesquisar Produto', () => {
        cy.contains('Products').click();
        cy.get('input[id="search_product"]').type('Dress');
        cy.get('button[id="submit_search"]').click();
        
        cy.get('.features_items').should('be.visible');
        cy.get('.title').should('contain', 'Searched Products');
    });

    it('TC10: Verificar Assinatura (Subscription) na Home', () => {
        // Rola até o fim da página
        cy.scrollTo('bottom');
        cy.get('h2').should('contain', 'Subscription');
        
        cy.get('input[id="susbscribe_email"]').type(faker.internet.email());
        cy.get('button[id="subscribe"]').click();
        
        cy.get('.alert-success').should('contain', 'You have been successfully subscribed!');
    });

    it('TC15: Place Order: Register before Checkout', () => {
        // 1. Cadastrar novo usuário (usando Faker para ser único)
        const nome = faker.person.firstName();
        const email = faker.internet.email();
        
        cy.contains('Signup / Login').click();
        cy.get('input[data-qa="signup-name"]').type(nome);
        cy.get('input[data-qa="signup-email"]').type(email);
        cy.get('button[data-qa="signup-button"]').click();

        // Preenche cadastro rápido
        cy.get('input[id="password"]').type('12345');
        cy.get('input[id="first_name"]').type(nome);
        cy.get('input[id="last_name"]').type('Sobrenome');
        cy.get('input[id="address1"]').type('Endereço Teste');
        cy.get('select[id="country"]').select('Canada');
        cy.get('input[id="state"]').type('Estado');
        cy.get('input[id="city"]').type('Cidade');
        cy.get('input[id="zipcode"]').type('12345');
        cy.get('input[id="mobile_number"]').type('123123123');
        cy.get('button[data-qa="create-account"]').click();
        
        cy.contains('Account Created!').should('be.visible');
        cy.get('a[data-qa="continue-button"]').click();
        cy.contains(`Logged in as ${nome}`).should('be.visible');

        // 2. Adicionar produto ao carrinho
        cy.get('.add-to-cart').first().click();
        cy.contains('View Cart').click();
        
        // 3. Proceed to checkout
        cy.contains('Proceed To Checkout').click();
        
        // 4. Verificar endereço e colocar comentário
        cy.get('.heading').should('contain', 'Address Details');
        cy.get('textarea[name="message"]').type('Entrega urgente');
        cy.contains('Place Order').click();
        
        // 5. Pagamento (Fake)
        cy.get('input[name="name_on_card"]').type(nome);
        cy.get('input[name="card_number"]').type('1234567890123456');
        cy.get('input[name="cvc"]').type('123');
        cy.get('input[name="expiry_month"]').type('12');
        cy.get('input[name="expiry_year"]').type('2030');
        cy.get('button[data-qa="pay-button"]').click();
        
        // 6. Confirmação
        cy.get('[data-qa="order-placed"]').should('be.visible');
        
        // Deletar conta (Cleanup)
        cy.get('a[href="/delete_account"]').click();
        cy.get('[data-qa="account-deleted"]').should('be.visible');
    });
});
