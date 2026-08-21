describe("Learning checkboxes clicks", function () {
  it("Checkboxes practice test case", function () {
    cy.visit("https://rahulshettyacademy.com/AutomationPractice/");

    //static dropdowns
    cy.get("#checkBoxOption1")
      .check()
      .should("be.checked")
      .and("have.value", "option1");
    cy.get("#checkBoxOption1").uncheck().should("be.not.checked");
    cy.get("input[type='checkbox']").check(["option2", "option3"]);
    //cy.get("select").select("option2").should("have.value", "option2");
    cy.get("#dropdown-class-example")
      .select("option3")
      .should("have.value", "option3");

    //Dynamic dropdowns
    cy.get("#autocomplete").type("ind");
    cy.get(".ui-menu-item div").each(($element, index, $list) => {
      if ($element.text() == "India") {
        $element.click();
      }
    });
    cy.get("#autocomplete").should("have.value", "India");

    //hide-textbox visile or invisible mode
    cy.get("#displayed-text").should("be.visible");
    cy.get("#hide-textbox").click();
    cy.get("#displayed-text").should("not.be.visible");
    cy.get("#show-textbox").click();
    cy.get("#displayed-text").should("be.visible");

    //radio buttons
    cy.get("[value=radio1]").check().should("be.checked");
  });
});
