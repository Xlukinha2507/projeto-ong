-- ==========================================
-- PROJETO MAOS QUE AJUDAM
-- Banco de dados da ONG
-- ==========================================

SET NAMES utf8mb4;

DROP DATABASE IF EXISTS maos_que_ajudam;

CREATE DATABASE maos_que_ajudam
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

USE maos_que_ajudam;


-- ==========================================
-- TABELA: DOADOR
-- ==========================================

CREATE TABLE doador (
    id_doador INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(100) UNIQUE,
    telefone VARCHAR(20),
    data_cadastro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);


-- ==========================================
-- TABELA: BENEFICIARIO
-- ==========================================

CREATE TABLE beneficiario (
    id_beneficiario INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    telefone VARCHAR(20),
    endereco VARCHAR(200) NOT NULL,
    data_cadastro TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);


-- ==========================================
-- TABELA: DOACAO
-- ==========================================

CREATE TABLE doacao (
    id_doacao INT AUTO_INCREMENT PRIMARY KEY,
    id_doador INT NOT NULL,
    data_doacao DATE NOT NULL,
    descricao VARCHAR(255),
    FOREIGN KEY (id_doador)
        REFERENCES doador(id_doador)
);


-- ==========================================
-- TABELA: CATEGORIA
-- ==========================================

CREATE TABLE categoria (
    id_categoria INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL UNIQUE,
    descricao VARCHAR(255)
);


-- ==========================================
-- TABELA: ITEM
-- ==========================================

CREATE TABLE item (
    id_item INT AUTO_INCREMENT PRIMARY KEY,
    id_categoria INT NOT NULL,
    nome VARCHAR(150) NOT NULL,
    quantidade INT NOT NULL CHECK (quantidade >= 0),
    unidade VARCHAR(30) NOT NULL,
    FOREIGN KEY (id_categoria)
        REFERENCES categoria(id_categoria)
);


-- ==========================================
-- TABELA: DOACAO_ITEM
-- ==========================================

CREATE TABLE doacao_item (
    id_doacao INT NOT NULL,
    id_item INT NOT NULL,
    quantidade INT NOT NULL CHECK (quantidade > 0),

    PRIMARY KEY (id_doacao, id_item),

    FOREIGN KEY (id_doacao)
        REFERENCES doacao(id_doacao)
        ON DELETE CASCADE,

    FOREIGN KEY (id_item)
        REFERENCES item(id_item)
);


-- ==========================================
-- TABELA: ENTREGA
-- ==========================================

CREATE TABLE entrega (
    id_entrega INT AUTO_INCREMENT PRIMARY KEY,
    id_beneficiario INT NOT NULL,
    data_entrega DATE NOT NULL,
    descricao VARCHAR(255),
    status VARCHAR(30) NOT NULL DEFAULT 'realizada',
    FOREIGN KEY (id_beneficiario)
        REFERENCES beneficiario(id_beneficiario)
);