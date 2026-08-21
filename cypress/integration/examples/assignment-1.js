describe("Assignment-1 on Calenders", () => {
  it("Calender test case", () => {
    cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    cy.wait(5000);
    const monthNumber = "6";
    const date = "15";
    const year = "2027";
    const expectedList = [monthNumber, date, year];
    cy.get(".react-date-picker__inputGroup").click();
    cy.get(".react-calendar__navigation__label").click();
    cy.get(".react-calendar__navigation__label").click();
    cy.contains("button", year).click();
    cy.get(".react-calendar__year-view__months__month")
      .eq(Number(monthNumber - 1))
      .click();
    cy.contains("abbr", date).click();

    //Assertion
    cy.get(".react-date-picker__inputGroup__input").each(($element, index) => {
      cy.wrap($element).invoke("val").should("equal", expectedList[index]);
    });
  });
});
// describe("Assignment-1 on Calenders", () => {
//   it("Calender test case", () => {
//     cy.visit("https://rahulshettyacademy.com/seleniumPractise/#/offers");
//     cy.get(".react-date-picker__calendar-button__icon").click();
//     cy.get(".react-calendar__navigation__label").click();
//     cy.get(".react-calendar__navigation__label").click();
//     cy.get(".react-calendar__decade-view__years > :nth-child(7)").click();
//     cy.get(".react-calendar__year-view__months > :nth-child(6)").click();
//     cy.get(":nth-child(16) > abbr").click();
//     cy.wait(2000);
//     cy.get("[name='month']").should("have.value", "6");
//     cy.get("[name='day']").should("have.value", "15");
//     cy.get("input[value='2027']").should("have.value", "2027");
//   });
// });
