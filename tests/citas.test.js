
import test from 'node:test';
import assert from 'node:assert/strict';

function esCorreoValido(correo) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

test('valida correo correcto', () => {
  assert.equal(esCorreoValido('clinica@ejemplo.com'), true);
});

test('rechaza correo inválido', () => {
  assert.equal(esCorreoValido('clinica-sin-arroba'), false);
});