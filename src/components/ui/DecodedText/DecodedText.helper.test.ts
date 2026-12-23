import { scrambleText } from './DecodedText.helper';

describe('scrambleText', () => {
  it('keeps the length and the spaces while it is being decoded', () => {
    const scrambledText = scrambleText('Trabajo de fin', 0);

    expect(scrambledText).toHaveLength('Trabajo de fin'.length);
    expect(scrambledText.charAt(7)).toBe(' ');
  });

  it('shows the real text at the end', () => {
    expect(scrambleText('Proyectos', 1)).toBe('Proyectos');
  });
});
