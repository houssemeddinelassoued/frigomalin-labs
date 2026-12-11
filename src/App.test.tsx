import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { App } from './App';

describe('App (coquille)', () => {
  it('affiche les quatre écrans dans la navigation', () => {
    render(<App />);
    for (const name of ['Inventaire', 'Ajouter', 'Que cuisiner ?', 'Impact']) {
      expect(screen.getByRole('button', { name })).toBeTruthy();
    }
  });

  it("change d'écran au clic", () => {
    render(<App />);
    fireEvent.click(screen.getAllByRole('button', { name: 'Impact' })[0]);
    expect(screen.getByRole('heading', { level: 2, name: 'Impact' })).toBeTruthy();
  });
});
