Feature: Purchase Product

  Scenario: Buy two products successfully
    Given I launch the application
    When I open Categories
    And I select Fashion
    Then Fashion products should be displayed
    When I search for "Ivory Frost"
    Then search results should contain "Ivory Frost"
    When I open product "Ivory Frost Classic Overcoat"
    Then Product "Ivory Frost Classic Overcoat" details should be displayed
    When I select size "M"
    When I add the product to the cart
    And I open the Cart
    Then the product "Ivory Frost Classic Overcoat" should be displayed in the Cart