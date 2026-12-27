import { fireEvent, render, screen } from '@testing-library/react';
import { CVProvider, useCV } from './CVContext';

const Editor = () => {
  const { state, dispatch, actionTypes, saveFailed } = useCV();
  return (
    <>
      <input
        aria-label="Name"
        value={state.personalInfo.fullName}
        onChange={(e) => dispatch({ type: actionTypes.UPDATE_PERSONAL_INFO, payload: { fullName: e.target.value } })}
      />
      {saveFailed && <p role="alert">not saved</p>}
    </>
  );
};

const typeName = (value) => fireEvent.change(screen.getByLabelText('Name'), { target: { value } });

afterEach(() => {
  jest.restoreAllMocks();
  localStorage.clear();
});

test('saves the CV as it is edited', () => {
  render(<CVProvider><Editor /></CVProvider>);
  typeName('Ada');
  expect(JSON.parse(localStorage.getItem('cvMakerData')).personalInfo.fullName).toBe('Ada');
  expect(screen.queryByRole('alert')).toBeNull();
});

test('keeps the editor open and says so when storage is full', () => {
  jest.spyOn(console, 'error').mockImplementation(() => {});
  jest.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('full', 'QuotaExceededError');
  });
  render(<CVProvider><Editor /></CVProvider>);
  typeName('Ada');
  expect(screen.getByLabelText('Name').value).toBe('Ada');
  expect(screen.getByRole('alert')).toBeTruthy();
});
