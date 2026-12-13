import { describe, it, expect } from "vitest";
import { validarEmail, validarNomUsuario, validarPassword } from "./validacion.js";

describe("validarEmail", () => {
  it("devuelve null para un email válido", () => {
    expect(validarEmail("ana@ejemplo.es")).toBeNull();
  });

  it("devuelve mensaje de error si el email está vacío", () => {
    expect(validarEmail("")).toBe("El correo electrónico es obligatorio");
  });

  it("devuelve mensaje de error si el email no tiene formato válido", () => {
    expect(validarEmail("no-es-un-email")).toBe(
      "El correo electrónico no es válido, comprueba los caracteres y el formato"
    );
  });
});

describe("validarNomUsuario", () => {
  it("devuelve null si el usuario tiene al menos 3 caracteres", () => {
    expect(validarNomUsuario("Ana")).toBeNull();
  });

  it("devuelve mensaje de error si el usuario tiene menos de 3 caracteres", () => {
    expect(validarNomUsuario("An")).toBe("El nombre de usuario debe tener al menos 3 caracteres");
  });
});

describe("validarPassword", () => {
  it("devuelve null si la contraseña cumple la política mínima", () => {
    expect(validarPassword("Abcdef12!")).toBeNull();
  });

  it("devuelve mensaje de error si la contraseña es muy corta", () => {
    expect(validarPassword("Ab1!")).toBe("La contraseña debe tener al menos 8 caracteres");
  });
});
