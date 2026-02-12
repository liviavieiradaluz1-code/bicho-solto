package br.edu.ifg.luziania.controller;

import io.quarkus.qute.CheckedTemplate;
import io.quarkus.qute.TemplateInstance;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;

//@Path definem o caminho (URL) para um metodo de negócio em um endpoint de um serviço web REST.
@Path("/denunciar")
public class DenunciarController {

    //@CheckedTemplate, você define uma classe estática aninhada com métodos estáticos nativos. Esses métodos correspondem a arquivos de template
    @CheckedTemplate
    public static class Templates {
        public static native TemplateInstance denunciar();
    }
    //@Get é um tipo de anotação do Jakarta RESTful Web Services (JAX-RS) usada em um metodo de um recurso (classe) para mapeá-lo para o metodo de requisição HTTP GET
    @GET
    //@Produces define o tipo de mídia (formato de dados) que um metodo ou classe de recurso pode produzir e enviar de volta ao cliente HTTP.
    @Produces(MediaType.TEXT_HTML)
    public TemplateInstance get() {
        return Templates.denunciar();
    }

}
