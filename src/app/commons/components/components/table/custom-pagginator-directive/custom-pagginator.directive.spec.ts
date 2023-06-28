import { CustomPagginatorDirective } from './custom-pagginator.directive';

describe('CustomPagginatorDirective', () => {
  it('should create an instance', () => {
    let directive: CustomPagginatorDirective;
    // @ts-ignore
    directive = new CustomPagginatorDirective();
    expect(directive).toBeTruthy();
  });
});
