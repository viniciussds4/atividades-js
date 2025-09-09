CREATE DATABASE db_gen_school;

CREATE TABLE tb_estudantes (
id BIGINT AUTO_INCREMENT,
nome VARCHAR(100) NOT NULL,
serie INT,
curso VARCHAR(100),
nota DECIMAL(2,1),
aprovacao BOOLEAN,
PRIMARY KEY (id)
);

SELECT * FROM tb_estudantes;

ALTER TABLE tb_estudantes CHANGE serie serie_ano VARCHAR(100);

INSERT INTO tb_estudantes(nome, serie_ano, curso, nota, aprovacao) VALUES
("Alex", 3, "Fotografia II", 2.8, FALSE),
("Brunas", 1, "História da Arte", 7.2, TRUE),
("Caleb", 2, "Roteiro", 4.8, FALSE),
("Geovanni", 3, "Vídeo Digital", 8.7, FALSE),
("Matheus", 1, "Roteiro", 5.8, FALSE),
("Natalia", 3, "Audio e Sonoridade", 9.8, TRUE),
("Rafaela", 1, "Empreendorismo", 4.9, FALSE),
("Samuel", 3, "Edição", 7.7, TRUE),
("Vinicius", 2, "Fotografia", 8.5, TRUE);

SELECT * FROM tb_estudantes WHERE nota > 7.0;

UPDATE tb_estudantes SET nota = 7.2, aprovacao = TRUE  WHERE id = 3;