
import { LabStep } from '../types';

const steps: LabStep[] = [
  {
    id: 1,
    title: "Creación del Proyecto",
    description: "Iniciaremos creando un nuevo proyecto de Angular desde cero utilizando el CLI.",
    content: "Asegúrate de no incluir ruteo y seleccionar CSS plano como procesador de estilos.",
    commands: ["ng new mi-proyecto-tdd --routing=false --style=css"],
    code: "// Estructura inicial generada\n// src/\n//   app/\n//     app.component.ts\n//     app.component.html\n//     app.component.spec.ts"
  },
  {
    id: 2,
    title: "Creación de la Clase Calculator",
    description: "Utilizaremos el comando de generación para crear nuestra clase lógica.",
    content: "Esto creará un archivo .ts donde definiremos nuestras operaciones matemáticas.",
    commands: ["ng generate class Calculator"],
    code: "export class Calculator {\n  // Método para multiplicar\n  multiply(a: number, b: number): number {\n    return a * b;\n  }\n}"
  },
  {
    id: 3,
    title: "Pruebas Manuales (Paso 1 TDD)",
    description: "Antes de automatizar, vamos a instanciar la clase y verificar el resultado en consola.",
    content: "Esto simula la fase inicial de TDD donde validamos la lógica básica de forma explícita.",
    code: "const calc = new Calculator();\nconst result = calc.multiply(5, 5);\n\nif (result === 25) {\n  console.log('Test Pasó: 5 * 5 = 25');\n} else {\n  console.error('Test Falló');\n}"
  },
  {
    id: 4,
    title: "Refactorización y División",
    description: "Añadiremos el método de división y manejaremos el caso de error por cero.",
    content: "Siguiendo el ciclo TDD, refactorizamos para devolver 'null' cuando se divide para cero.",
    code: "divide(a: number, b: number): number | null {\n  if (b === 0) {\n    return null;\n  }\n  return a / b;\n}"
  },
  {
    id: 5,
    title: "Automatización con Jasmine",
    description: "Ahora trasladamos nuestras pruebas al archivo .spec.ts usando describe e it.",
    content: "Usaremos 'expect' para las aserciones automáticas de Karma.",
    commands: ["ng test"],
    code: "describe('Calculator', () => {\n  let calculator: Calculator;\n\n  beforeEach(() => {\n    calculator = new Calculator();\n  });\n\n  it('debería multiplicar 10 * 2 y obtener 20', () => {\n    expect(calculator.multiply(10, 2)).toBe(20);\n  });\n\n  it('debería retornar null al dividir por cero', () => {\n    expect(calculator.divide(10, 0)).toBeNull();\n  });\n});"
  }
];

export default { steps };
