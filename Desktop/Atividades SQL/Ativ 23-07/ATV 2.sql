CREATE DATABASE db_ecommerce;

USE db_ecommerce;

CREATE TABLE tb_produtos(
id BIGINT AUTO_INCREMENT,
produto VARCHAR(255) NOT NULL,
marca VARCHAR(255) NOT NULL,
modelo VARCHAR(255) NOT NULL,
tipo VARCHAR(255) NOT NULL,
ano DATE NOT NULL,
preco INT NOT NULL,
PRIMARY KEY (id)
);

ALTER TABLE tb_produtos MODIFY preco DECIMAL(6,2);

INSERT INTO tb_produtos(produto, marca, modelo, tipo, ano, preco) VALUES
("Celular", "Samsung", "Galaxy S25", "Eletrônico", "2025-01-22", 4500),
("Celular", "Apple", "iPhone 16", "Eletrônico", "2024-09-24", 4841.10),
("Maquina Lavar Roupas", "Electrolux", "15kg Premium Care (LEC15)", "Eletrodoméstico", "2023-05-12", 2249),
("Maquina Lavar Roupas", "LG", "Smart VC2 Black", "Eletrodomésticoa", "2025-03-22", 4654.05),
("Panela", "Sahara Casambiente", "Jogo Panela 8 pç Cerâmico", "Utensílio Cozinha", "2022-07-29", 569.98),
("Panela", "Tramontina", "Solar Inox 6 pç", "Utensílio Cozinha", "2025-01-22", 872.90),
("Ferramenta", "Sparta", "Kit 129 pç", "Utensílio", "2017-01-02", 125.30),
("Ferramenta", "Dexter", "Aço Cromo-Vanádio 108 pç", "Utensílio", "2015-08-15", 549.90);

SELECT * FROM tb_produtos;

SELECT * FROM tb_produtos WHERE preco < 500;

SELECT * FROM tb_produtos WHERE preco > 500;

UPDATE tb_produtos SET preco = 489.98 WHERE id = 8;