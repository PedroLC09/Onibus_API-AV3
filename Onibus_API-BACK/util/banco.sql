CREATE DATABASE onibus_api;
USE onibus_api;

CREATE TABLE Linha (
	id_linha INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    nome_linha VARCHAR(125) NOT NULL,
    numero_linha INT NOT NULL,
    origem_linha VARCHAR(45) NOT NULL,
    destino_linha VARCHAR(45) NOT NULL,
    sentido_linha VARCHAR(45),
    numero_veiculo INT NOT NULL
);

CREATE TABLE Usuario (
    id_usuario INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
    nome_usuario VARCHAR(125) NOT NULL,
    linha_favorita VARCHAR(45) NOT NULL
);