import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicUiPanel } from './dynamic-ui-panel';

describe('DynamicUiPanel', () => {
  let component: DynamicUiPanel;
  let fixture: ComponentFixture<DynamicUiPanel>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DynamicUiPanel]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DynamicUiPanel);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
