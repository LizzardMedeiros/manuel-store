#!/bin/sh

# Caminho para o package-lock.json
LOCK_FILE="./package-lock.json"
# Caminho para o hash salvo
HASH_FILE="./.package-lock.hash"

# Calcula o hash atual do package-lock.json
CURRENT_HASH=$(sha256sum "$LOCK_FILE" | awk '{ print $1 }')

# Verifica se o arquivo de hash existe e se o conteúdo é diferente
if [ -f "$HASH_FILE" ]; then
  SAVED_HASH=$(cat "$HASH_FILE")
else
  SAVED_HASH=""
fi

# Se os hashes forem diferentes, instala as dependências e salva o novo hash
if [ "$CURRENT_HASH" != "$SAVED_HASH" ]; then
  echo "package-lock.json foi alterado. Instalando dependências..."
  npm install
  echo "$CURRENT_HASH" > "$HASH_FILE"
else
  echo "Nenhuma alteração em package-lock.json. Pulando npm install."
fi
# Executa o comando passado via docker-compose
exec "$@"
