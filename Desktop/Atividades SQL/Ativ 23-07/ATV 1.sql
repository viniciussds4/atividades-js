CREATE DATABASE db_recursos_humano

CREATE TABLE tb_funcionarios(
id BIGINT AUTO_INCREMENT,
nome VARCHAR(255) NOT NULL,
cargo VARCHAR(255) NOT NULL,
setor VARCHAR(255) NOT NULL,
salario DECIMAL (6,2) NOT NULL,
PRIMARY KEY (id)
);

SELECT * FROM tb_funcionarios;

DROP DATABASE db_recursos_humano;

CREATE DATABASE db_recursos_humano;

USE db_recurso_humano;

CREATE TABLE tb_funcionarios(
id BIGINT AUTO_INCREMENT,
nome VARCHAR(255) NOT NULL,
cargo VARCHAR(255) NOT NULL,
setor VARCHAR(255) NOT NULL,
salario DECIMAL (6,2) NOT NULL,
PRIMARY KEY (id)
);

ALTER TABLE tb_funcionarios ADD data_nascimento DATE;

INSERT INTO tb_funcionarios(nome, cargo, setor, salario, data_nascimento) VALUES
("SANA COSTA", "Chefe Setor", "Contabilidade", 7500, "1989-11-17"),
("DANILA OLIVEIRA", "Almoxarifado", "ADM", 2100.14, "2001-08-05"),
("LEIA MULLER", "Auxiliar Limpeza", "Facilities", 1380.56, "1996-05-22"),
("MARCOS SILVA", "Vendedor", "Comercial/Vendas", 1987.88, "2003-01-18"),
("CALEB SOUZA", "Chefe Vendas", "Comercial/Vendas", 2370.25, "2000-11-28");

SELECT * FROM tb_funcionarios WHERE salario < 2000;

SELECT * FROM tb_funcionarios WHERE salario >2000;

UPDATE tb_funcionarios SET salario = 2682.78 WHERE id = 5;