# Title
Als gebruiker wil ik kunnen inloggen zodat ik toegang krijg tot afgeschermde delen van het systeem zoals de user-profile-page.

## Acceptatiecriteria

- c1: alleen geregisteerde gebruikers kunnen inloggen
- c2: een gebruiker hoeft zich niet meer in te loggen voor N X (N is een getal en X kan zijn minuten, uren, dagen, jaren) maar maakt gebruik van een token om zich te identificeren.
- c3: alleen email en een password worden geaccepteerd als input
- c4: wanneer het registeren nog niet klaar is, dan mag gebruik worden gemaakt van tijdelijk data structuur voor user
- c5: is de gebruiker ingelogd, dan wordt de optie voor inloggen vervangen met de optie om naar de profile-page te gaan

- c6: wanneer de gebruiker niet kan inloggen moet de gebruiker doorverwezen worden naar een account-recover-page
- c7: wanneer het systeem de gebruiker niet kan inloggen voor de 4de keer door het falen van de back end, dan moet de gebruiker contact op kunnen nemen


## Eisen

- f1: de inlog-page heeft twee invoervelden en een submit knop
- f2: wanneer een fout optreedt moet de gebruiker geinformeerd worden via een boodschap op het scherm
- f3: een password bestaat uit minimaal 9 characters, heeft minimaal 1 cijfer en 1 van de volgende characters: !@#$%
- f4: er is altijd de optie om naar de account-recover-page en sign-up-page te gaan

## Happy Path

Voorwaarden om te beginnen aan dit path:
- v1: De gebruiker heeft een geregisteerd account.
- v2: 

Uitkomsten van de happy path:
- u1: er is een login token zodat de gebruiker niet zelf hoeft in te loggen
- u2: de gebruiker wordt doorverwezen naar de beginpagina

1. De gebruiker geeft zijn intentie om in te loggen
    1.a. Het systeem checkt of er een token is
        1.a.1.a. er geen token
        1.a.1.b. Het systeem geeft het inlogformulier
        
        1.a.2.a. er is token
        1.a.2.b. Het systeem verstuurt het token naar de back end

            1.a.2.b.1 Het systeem ontvangt een positieve reactie van de back end
            1.a.2.b.2 Het systeem toont de welkom-page

            1.a.2.b.3 Het systeem ontvangt een negative reactie van de back end
            1.a.2.b.4 Het systeem geeft het inlogformulier

2. De gebruiker vult zijn email in
    2.a. Het systeem checkt of het een valide emailadres is

        2.a.1. Het email klopt

            2.a.1.1 het syseem doet niets.
        
3. De gebruiker vult zijn password in
    3.a. Het systeem checkt of het een valide password is (zie  c4)
        
        3.a.1. Het password klopt
        
            3.a.1.1 het syseem doet niets

4. De gebruiker levert het inlogformulier in
    4.a. Het systeem checkt nogmaals de ingevulde gegevens
    4.a.3. De gegevens kloppen
        4.a.3.1. Het systeem verstuurt de gegevens naar het back end systeem
            4.a.3.1.a. Het systeem ontvangt een token van het back end systeem
            4.a.3.1.b. Het systeem slaat de token op
            4.a.3.1.c. Het systeem toont de welkom-page

## Unhappy Path
> De unhapy path(s) zijn de ongewenste flow(s) van de gebruiker. Hiervoor worden de Happy paths als basis genomen. De unhappy paths zijn gelinked aan de betreffende happy paths.

2.a.2. Het email klopt niet
    2.a.2.1 het systeem geeft een foutmelding terug aan de gebruiker

3.a.2. Het password klopt niet
    3.a.2.1 het systeem geeft een foutmelding terug aan de gebruiker
    
4.a.1. Het email klopt niet
    4.a.1.1. het systeem geeft een foutmelding terug aan de gebruiker
    4.a.2.2. de gebruiker gaat terug naar stap 2.

4.a.2. Het password klopt niet
    4.a.2.1. het systeem geeft een foutmelding terug aan de gebruiker
    4.a.2.2. de gebruiker gaat terug naar stap 3.

4.a.3.2. Het systeem verstuurt de gegevens naar het back end systeem
    4.a.3.2.a.1 Het systeem ontvangt een reactie dat de gebruiker niet bestaat van het systeem met behulp van een HTTP 400 status code
    4.a.3.2.a.2 Het systeem toont de gebruiker dat de gebruikers informatie niet bekent is
    4.a.3.2.a.3 de gebruiker gaat terug naar stap 2.

4.a.3.2. Het systeem verstuurt de gegevens naar het back end systeem
    4.a.3.2.b.1 Het systeem ontvangt een reactie dat er een fout is opgetreden in de back end met behulp van een HTTP 500 status code
        4.a.3.2.b.2.a Deze melding is de eerste, 2de en 3de keer
            4.a.3.2.b.2.a.1 Het systeem toont de gebruiker dat de gebruiker nogmaals moet inloggen
            4.a.3.2.b.2.a.2 de gebruiker gaat terug naar stap 2.
        4.a.3.2.b.2.b Deze melding is de 4de keer
            4.a.3.2.b.2.b.1 Het systeem toont de gebruiker dat de gebruiker contact moet opnemen
            4.a.3.2.b.2.b.2 Het systeem toont de contact-page. 

## Test
> Hier komen de tests te staan die moeten worden uitgevoerd. Doel: vertel wat je waarom test hierin; Type tests: "unit-, integration-, e2e test"; input bij de test, afhankelijk van type; verwacht resultaat/output.

| Test nummer | Doel | Type test | Test input | Resultaat test |
| ------ | ------ | ------ | ------ |  ------ |
| 1 | ... | ... | ... | ... |
| 2 | ... | ... | ... | ... |

## Constraints
> Constraints zijn de zaken die vast staan en/of worden vastgesteld door de opdrachtgever of PO. Benoem deze in de wiki. Denk aan de taal, frameworks, middlewere, etc.


## Bronnen
> Benoem hier alle bronnen die je hebt gebruikt voor dit issue. Denk aan uitleg van functionaliteit, artikelen die oplossing bied voor problemen, bronvermelding van afbeeldingen, etc.
