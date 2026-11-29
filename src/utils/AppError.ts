export class AppError extends Error {
  public statusCode: number;

  constructor(statusCode: number, message: string) {
    super(message);
    ((this.statusCode = statusCode), (this.name = "AppError"));

    // Maintain the correct prototype chain
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
