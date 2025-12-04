Feature: Login

  Scenario: Login exitoso
    Given que estoy en la pagina de login
    When ingreso credenciales validas
    Then el login debe ser exitoso

  Scenario: Login fallido
    Given que estoy en la pagina de login
    When ingreso credenciales invalidas
    Then el login debe fallar
