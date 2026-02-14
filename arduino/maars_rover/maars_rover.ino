/*
 * MAARS - Drive-By Science & Energy-Optimal Nav
 * LEDs: DBS (data priority), EOA (path), Power
 * Button: simulate data capture
 */
#define LED_DBS 2
#define LED_EOA 3
#define LED_POWER 4
#define BTN 6

void setup() {
  Serial.begin(9600);
  pinMode(LED_DBS, OUTPUT);
  pinMode(LED_EOA, OUTPUT);
  pinMode(LED_POWER, OUTPUT);
  pinMode(BTN, INPUT_PULLUP);
  Serial.println(F("MAARS Ready - DBS + EOA"));
}

void loop() {
  digitalWrite(LED_POWER, HIGH);
  if (digitalRead(BTN) == LOW) {
    delay(50);
    while (digitalRead(BTN) == LOW) delay(10);
    int impact = random(50, 100);
    Serial.print(F("DBS_DATA impact="));
    Serial.println(impact);
    digitalWrite(LED_DBS, HIGH);
    delay(200);
    digitalWrite(LED_DBS, LOW);
  }
  digitalWrite(LED_EOA, (millis() / 1000) % 2 == 0);
  delay(100);
}
