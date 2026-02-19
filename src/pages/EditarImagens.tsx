/**
 * PÁGINA DE EDIÇÃO DE IMAGENS
 * 
 * Esta página contém IMAGENS SOLTAS que você pode editar clicando em EDITAR
 * As URLs dessas imagens são usadas automaticamente nos componentes:
 * - Casas (CASA 1, 2, 3)
 * - Galeria (6 fotos)
 * 
 * Instruções:
 * 1. Clique em EDITAR (ícone de lápis)
 * 2. Clique em qualquer imagem abaixo
 * 3. No painel direito, procure por "src" ou "image source"
 * 4. Cole a nova URL da imagem
 * 5. Clique SAVE
 */

export default function EditarImagens() {
  return (
    <div className="hidden">
      {/* IMAGENS DAS CASAS - EDITÁVEIS */}
      <section id="editar-casas">
        <h2>Editar Imagens das Casas</h2>
        
        <img
          id="casa1-img"
          src="https://private-us-east-1.manuscdn.com/sessionFile/2dBnHHNoI3C4GtpJnXTYw2/sandbox/Feaff94RG6FLaAtUdaXt6v-img-2_1771502249000_na1fn_cGFydHktc3BhY2UtMQ.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvMmRCbkhITm9JM0M0R3RwSm5YVFl3Mi9zYW5kYm94L0ZlYWZmOTRSRzZGTGFBdFVkYVh0NnYtaW1nLTJfMTc3MTUwMjI0OTAwMF9uYTFmbl9jR0Z5ZEhrdGMzQmhZMlV0TVEucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=bTymU7nfxCay0N4oSqRjGvpRWz9U43p5dsy5-dMmmNgv4wgPZQg4zqbF3OQ50~ox6krZfZYi6S3HVfcMPe4YkTf7RgXefdwipozLM64vfIISzyFkQlYFnZlo3SRHLzJyyQ666rG-0ENK2r1qwRQphiqRxXlMAyFWnUWgSAGskpSPofVjcGr3SRM1gobLSlUoX8L8A9TOqxqIvOASrD8~UKtTaeaQlstMUFcqysIuZw8UTkoPmWhkClXZTqeO9rSfy8MdaI3XlDSNY--VWLR-xZX3V~eGKrn~VncKPtkGuFbQfo5Q0zL2EWiZi46FbLgB91f9Cq9vnum6ymyBcvpgcQ__"
          alt="Casa 1"
          className="w-full"
        />

        <img
          id="casa2-img"
          src="https://private-us-east-1.manuscdn.com/sessionFile/2dBnHHNoI3C4GtpJnXTYw2/sandbox/Feaff94RG6FLaAtUdaXt6v-img-3_1771502255000_na1fn_cGFydHktc3BhY2UtMg.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvMmRCbkhITm9JM0M0R3RwSm5YVFl3Mi9zYW5kYm94L0ZlYWZmOTRSRzZGTGFBdFVkYVh0NnYtaW1nLTNfMTc3MTUwMjI1NTAwMF9uYTFmbl9jR0Z5ZEhrdGMzQmhZMlV0TWcucG5nP3gtb3NzLXByb2Nlc3M9aW1hZ2UvcmVzaXplLHdfMTkyMCxoXzE5MjAvZm9ybWF0LHdlYnAvcXVhbGl0eSxxXzgwIiwiQ29uZGl0aW9uIjp7IkRhdGVMZXNzVGhhbiI6eyJBV1M6RXBvY2hUaW1lIjoxNzk4NzYxNjAwfX19XX0_&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=IGbzrEnqeno2JW9BHWej3vzYn8nrDW-fInm~5gZQnwVh4hIbnVANSErHOhRWaCLo3gZmziPubES~0QTYMfMQiYuJwcmqGubCH0gz2k1f8-e1-Sbcp99Z11~Z62zsA0zMMSJapo6oazNGcOecFv3J9GIaPplG5KyQ-2caxYRVd6unBTkVkMQjFFQzBQD-7EC667x6G-6gO8jJE4byTuaCTjOIWoP-B0qcX58UNYb7h0dLbjelWOWhuhQkJs4PohcesovTw6kdAiHCtRPlHzd-KjBq6jVJZ7AOeSRT85oSbQ9~YLf77gr1Qgh0q4Ien5PR9hxO52MInPp9sNcqdOQScQ__"
          alt="Casa 2"
          className="w-full"
        />

        <img
          id="casa3-img"
          src="https://private-us-east-1.manuscdn.com/sessionFile/2dBnHHNoI3C4GtpJnXTYw2/sandbox/Feaff94RG6FLaAtUdaXt6v-img-4_1771502259000_na1fn_Z2FsbGVyeS1jb2xsYWdl.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvMmRCbkhITm9JM0M0R3RwSm5YVFl3Mi9zYW5kYm94L0ZlYWZmOTRSRzZGTGFBdFVkYVh0NnYtaW1nLTRfMTc3MTUwMjI1OTAwMF9uYTFmbl9aMkZzYkdWeWVTMWpiMnhzWVdkbC5wbmc~eC1vc3MtcHJvY2Vzcz1pbWFnZS9yZXNpemUsd18xOTIwLGhfMTkyMC9mb3JtYXQsd2VicC9xdWFsaXR5LHFfODAiLCJDb25kaXRpb24iOnsiRGF0ZUxlc3NUaGFuIjp7IkFXUzpFcG9jaFRpbWUiOjE3OTg3NjE2MDB9fX1dfQ__&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=texleCdcXD7p-7CjPlOCsmo6~QXf3RejLgXUXaZbGh7~VMW6IlLndzTONnnPQyCP8KqEYnZWiz8bX-gVClPokA~ggtElRTe5qRbA560fqC9RSVkDW48ADnKlTPEinVDRt6wVNOsgcOnyjO-Fx6EHjnN5EDbJobgX5zLnMcEf0sYkrPG6nlsJ2LDxIgo2ulgEqnmDMXVXsAQ7nqWMF8XjliFGeFGEls3eo~5y4Wig34GLNq91ZZnSpxG6egwGoWMbRrVHZlYvneF2obRHcmodHLeq-nKtUzUbI~3p1Ptp5Tr2aVQjssIAbMvx6oDC~CJXqj2aSxe5X2PHJcXQNF9UqA__"
          alt="Casa 3"
          className="w-full"
        />
      </section>

      {/* IMAGENS DA GALERIA - EDITÁVEIS */}
      <section id="editar-galeria">
        <h2>Editar Imagens da Galeria</h2>
        
        <img
          id="galeria1-img"
          src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=800&fit=crop"
          alt="Galeria 1"
          className="w-full"
        />

        <img
          id="galeria2-img"
          src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1200&h=800&fit=crop"
          alt="Galeria 2"
          className="w-full"
        />

        <img
          id="galeria3-img"
          src="https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=1200&h=800&fit=crop"
          alt="Galeria 3"
          className="w-full"
        />

        <img
          id="galeria4-img"
          src="https://images.unsplash.com/photo-1599027528406-245d50f886da?w=1200&h=800&fit=crop"
          alt="Galeria 4"
          className="w-full"
        />

        <img
          id="galeria5-img"
          src="https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=1200&h=800&fit=crop"
          alt="Galeria 5"
          className="w-full"
        />

        <img
          id="galeria6-img"
          src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&h=800&fit=crop"
          alt="Galeria 6"
          className="w-full"
        />
      </section>
    </div>
  );
}
