/**
 * Classe base para erros de aplicação.
 * Permite distinguir erros esperados (de negócio) de erros inesperados (de sistema).
 */
class AppError extends Error {
  constructor({ message, action, statusCode = 500 }) {
    super(message);
    this.name = "AppError";
    this.action = action;
    this.statusCode = statusCode;
  }
}

class NotFoundError extends AppError {
  constructor({ message = "Recurso não encontrado.", action } = {}) {
    super({ message, action, statusCode: 404 });
    this.name = "NotFoundError";
  }
}

class ValidationError extends AppError {
  constructor({ message = "Dados inválidos.", action } = {}) {
    super({ message, action, statusCode: 400 });
    this.name = "ValidationError";
  }
}

class UnauthorizedError extends AppError {
  constructor({ message = "Não autorizado.", action } = {}) {
    super({ message, action, statusCode: 401 });
    this.name = "UnauthorizedError";
  }
}

/**
 * Handler de erros para usar em todos os endpoints da API.
 * Uso: no catch do endpoint, chame onError(error, response).
 */
function onError(error, response) {
  // Erros conhecidos da aplicação
  if (error instanceof AppError) {
    return response.status(error.statusCode).json({
      name: error.name,
      message: error.message,
      action: error.action,
      status_code: error.statusCode,
    });
  }

  // Erros inesperados — loga no servidor, mas não expõe detalhes ao cliente
  console.error(error);
  return response.status(500).json({
    name: "InternalServerError",
    message: "Ocorreu um erro interno no servidor.",
    action: "Entre em contato com o suporte.",
    status_code: 500,
  });
}

export { AppError, NotFoundError, ValidationError, UnauthorizedError, onError };
