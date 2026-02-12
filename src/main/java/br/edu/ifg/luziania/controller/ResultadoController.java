package br.edu.ifg.luziania.controller;

import io.quarkus.qute.Location;
import io.quarkus.qute.Template;
import io.quarkus.qute.TemplateInstance;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.QueryParam;

@Path("/resultado")
public class ResultadoController {

    @Inject
    @Location("ResultadoController/resultado.html")
    Template resultado;

    @GET
    public TemplateInstance resultadoPage(@QueryParam("email") String email,
                                          @QueryParam("autenticado") boolean autenticado) {

        return resultado
                .data("email", email)
                .data("autenticado", autenticado);
    }
}
