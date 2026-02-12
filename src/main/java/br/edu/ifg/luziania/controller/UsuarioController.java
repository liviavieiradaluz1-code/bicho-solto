package br.edu.ifg.luziania.controller;

import io.quarkus.qute.Location;
import io.quarkus.qute.Template;
import io.quarkus.qute.TemplateInstance;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.MediaType;
import java.util.Map;

@Path("/usuario")
public class UsuarioController {

    @Inject
    @Location("UsuarioController/usuario.html")
    Template usuario;

    @GET
    @Produces(MediaType.TEXT_HTML)
    public TemplateInstance usuarioPage() {
        // Passe os dados que o template espera
        return usuario.data("d", Map.of(
                "usuario", "Nome do Usuário",
                "tipo", "Usuário Comum",
                "descricao", "Descrição da denúncia",
                "status", "Em andamento"
        ));
    }
}