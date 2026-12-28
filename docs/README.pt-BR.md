# WorldCompiler

[English](../README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md) · [Español](README.es.md) · **Português (Brasil)** · [Français](README.fr.md) · [Deutsch](README.de.md)

<p align="center">
  <a href="images/hoenn.jpg"><img src="images/hoenn.jpg" width="54%" alt="Mapa de Hoenn, região de Pokémon, do vulcão às ilhas do leste"></a>
  <a href="images/aincrad.jpg"><img src="images/aincrad.jpg" width="45%" alt="Aincrad, o castelo flutuante de Sword Art Online"></a>
</p>

**Se você pudesse entrar no seu mundo favorito, qual seria a primeira parada?**

Trace uma rota de barco pelas ilhas de Hoenn. Dê a volta a pé no primeiro andar de Aincrad. Ou comece pela vila que você desenhou no caderno. No WorldCompiler, você e sua IA podem reunir pistas, descobrir de onde veio cada detalhe e planejar o mapa juntos.

## Comece com uma única mensagem

Copie e cole a mensagem em uma IA que possa ler e gravar arquivos e executar comandos no seu computador. Pode enviar o texto como está, incluir o nome do mundo e a versão ou dizer que prefere um projeto independente.

```text
Me ajude a criar um mundo seguindo as instruções do AGENTS.md em https://github.com/blessyou617/WorldCompiler
Confirme comigo qual mundo quero criar e prepare o espaço de trabalho no meu computador.
Se já houver um projeto compatível, dê continuidade a ele. Comece pelo mapa base e pelos dados geográficos.
```

Por padrão, sua IA procura projetos com o mesmo objetivo. Se puder reutilizar o que já existe, ela continua o trabalho em uma cópia local. Para publicar ou enviar contribuições a outros projetos, ela precisa da sua autorização.

**O que você vai ver**

1. **Seu mundo ganha forma.** Sua IA confere o que já existe e prepara um resumo. Abra uma referência para descobrir a origem de cada detalhe. As dúvidas e as versões conflitantes ficam à vista.
2. **Você pode comparar antes de decidir.** Um mapa mostra uma ponte. Numa edição posterior, aparece uma balsa. Se a época fizer diferença, sua IA pode mostrar as duas versões lado a lado no chat ou enviar um link para a comparação no espaço de trabalho. Você pode escolher uma delas, acrescentar contexto ou decidir depois. Enquanto isso, a IA pode avançar em outra parte do projeto.
3. **Um mapa para retomar de onde parou.** Assim que você ou sua IA escolher um mapa de trabalho, os pontos numerados vão ligar os lugares às tarefas. Guarde suas ideias pessoais à parte. Outra IA poderá continuar o projeto com os mesmos registros.

A interface no navegador está em chinês. Peça à sua IA para orientar você em português do Brasil. Quem faz a pesquisa é o seu próprio assistente. O espaço de trabalho salva os registros no seu computador e exibe os mapas que você fornece. Ele não gera terreno jogável.

<details>
<summary><strong>Experimente sem IA</strong></summary>

[Baixe o ZIP](https://github.com/blessyou617/WorldCompiler/archive/refs/heads/main.zip) e extraia os arquivos. Você precisa do [Python](https://www.python.org/downloads/) 3.8 ou superior e de um navegador moderno. No Windows, execute `start-workbench.cmd`. No macOS ou Linux, execute `python3 workbench.py --open` na pasta extraída. Deixe o terminal aberto.

Selecione **打开示例世界** (abrir o mundo de exemplo) e siga o caminho **资料库 → 地理证据 → 有争议** (biblioteca → evidências geográficas → em disputa). Dois registros divergem sobre a posição de um recife em relação a um farol. Abra as duas fontes e pense em que evidência resolveria a dúvida.

Use Ctrl+C para encerrar o servidor. Antes de mudar para outra cópia do projeto, faça um backup da pasta `worlds/` inteira. Não inclua essa pasta em commits públicos.

</details>

<details>
<summary><strong>Como o projeto funciona</strong></summary>

[Espaço de trabalho local](workbench.md) · [Guia de cartografia](mapping-guide.md) · [Interface para IA](agent-api.md) · [Acordo sobre o mapa base](base-map.md)

O [guia de Lanwan](../examples/lanwan/README.md) ensina a recuperar uma versão fixa do mapa e propor uma correção sem sobrescrever o trabalho anterior. Lanwan e Mist Isles são exercícios fictícios. As descrições foram criadas para esses exercícios e não vieram de livros nem de documentos digitalizados.

[Decisões iniciais](constitution.md) · [Produto](product.md) · [Plano de desenvolvimento](roadmap.md) · [Escopo verificado](status.md) · [Como contribuir](../AGENTS.md)

</details>

*As imagens de Pokémon e Sword Art Online mostram os mundos que inspiraram esta página. [Créditos das imagens](artwork.md)*
