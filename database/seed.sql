USE maos_que_ajudam;

-- CATEGORIAS
INSERT INTO categoria (nome, descricao) VALUES
('Alimentos', 'Alimentos não perecíveis'),
('Roupas', 'Roupas e agasalhos'),
('Higiene', 'Produtos de higiene pessoal'),
('Limpeza', 'Produtos de limpeza');

-- ITENS
INSERT INTO item (id_categoria, nome, quantidade, unidade) VALUES
(1, 'Arroz', 50, 'kg'),
(1, 'Feijão', 40, 'kg'),
(1, 'Macarrão', 30, 'pacotes'),
(2, 'Camiseta', 25, 'unidades'),
(2, 'Calça', 20, 'unidades'),
(3, 'Sabonete', 60, 'unidades'),
(3, 'Creme dental', 40, 'unidades'),
(4, 'Detergente', 30, 'unidades');
INSERT INTO usuario (nome, email, senha_hash)
VALUES (
    'Voluntário Demo',
    'voluntario@exemplo.com',
    '$2b$10$PJp/q/QGmu.EJIkB8X2t4u42fLroamcnDqNznOzmtGEkL.EL8/Ouq'
);