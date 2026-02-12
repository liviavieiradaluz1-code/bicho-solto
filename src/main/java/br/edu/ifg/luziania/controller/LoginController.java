package br.edu.ifg.luziania.controller;

import br.edu.ifg.luziania.dto.UsuarioDTO;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;

@Path("/login")
public class LoginController {

    // ---------- ABRIR LOGIN ----------
    @GET
    @Produces(MediaType.TEXT_HTML)
    public Response abrirLogin() {
        return Response.ok(new java.io.File("/login.html")).build();
    }

    // ---------- PROCESSAR LOGIN ----------
    @POST
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.TEXT_PLAIN)
    public Response login(UsuarioDTO dto) {

        // Admin
        if (dto.getEmail().equals("admin@ifg.edu") && dto.getPassword().equals("123")) {
            return Response.ok("admin").build();
        }

        // Usuário
        if (dto.getEmail().equals("user@ifg.edu") && dto.getPassword().equals("123")) {
            return Response.ok("usuario").build();
        }

        return Response.status(Response.Status.UNAUTHORIZED)
                .entity("erro")
                .build();
    }
}
