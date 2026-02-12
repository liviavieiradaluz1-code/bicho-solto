package br.edu.ifg.luziania.controller;

import io.quarkus.qute.Location;
import io.quarkus.qute.Template;
import io.quarkus.qute.TemplateInstance;
import jakarta.inject.Inject;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.Path;

@Path("/admin")
public class AdminController {

    @Inject
    @Location("AdminController/admin.html")
    Template admin;

    @GET
    public TemplateInstance adminPage() {
        return admin.instance();
    }
}
