const questions = [
  // ADOT License
  {
    category: "ADOT",
    question: "The speed limit approaching a school crosswalk is:",
    correct_answer: "15mph",
    possible_answers: ["15mph", "20mph", "25mph"],
  },
  {
    category: "ADOT",
    question:
      "A school bus is stopped on a four-lane road with its stop-sign arm extended, you must:",
    correct_answer: "Stop regardless of your direction of travel",
    possible_answers: [
      "Slow down and proceed with caution",
      "Stop if you are moving in the same direction of travel",
      "Stop regardless of your direction of travel",
    ],
  },
  {
    category: "ADOT",
    question:
      "All arrived at an uncontrolled intersection at the same time. Which has the right-of-way?:",
    correct_answer: "Car 3",
    possible_answers: ["Car 2", "Car 1", "Car 3"],
    img: "./assets/ADOT/Test1Q3.jpg",
  },
  {
    category: "ADOT",
    question: "When you see or hear an emergency vehicle approaching:",
    correct_answer: "Immediately drive to the right side of the road and stop",
    possible_answers: [
      "Immediately drive to the right side of the road and stop",
      "Slow down and permit the emergency vehicle to pass",
      "Remain alert and stay to the right",
    ],
  },
  {
    category: "ADOT",
    question: "This hand signal means:",
    correct_answer: "Stopping or slowing",
    possible_answers: ["Right turn", "Stopping or slowing", "Left turn"],
    img: "./assets/ADOT/Test1Q5.jpg",
  },
  {
    category: "ADOT",
    question: "You should give the right-of-way to any pedestrian who is:",
    correct_answer: "Crossing any street",
    possible_answers: [
      "In a marked crosswalk",
      "Crossing any street",
      "In any crosswalk or intersection",
    ],
  },
  {
    category: "ADOT",
    question: "When driving on wet roads you should:",
    correct_answer: "Reduce your speed",
    possible_answers: [
      "Reduce your speed",
      "Pump your brakes occasionally",
      "Switch to low beam headlights",
    ],
  },
  {
    category: "ADOT",
    question: "Before entering a road from an alley or driveway, you must:",
    correct_answer: "Stop before reaching the sidewalk",
    possible_answers: [
      "Flash your high beam headlights",
      "Sound your horn",
      "Stop before reaching the sidewalk",
    ],
  },
  {
    category: "ADOT",
    question: "When backing, you should:",
    correct_answer: "Turn and look out the rear window",
    possible_answers: [
      "Look in your inside rearview mirror",
      "Turn and look out the rear window",
      "Turn and look out the driver window",
    ],
  },
  {
    category: "ADOT",
    question: "The car that made a correct turn was:",
    correct_answer: "Car 3",
    possible_answers: ["Car 2", "Car 1", "Car 3"],
    img: "./assets/ADOT/Test1Q10.jpg",
  },
  {
    category: "ADOT",
    question: "If you are parking uphill and there is a curb, you should:",
    correct_answer: "Turn your wheels to the right, toward the curb",
    possible_answers: [
      "Turn your wheels to the right, toward the curb",
      "Keep your wheels straight ahead",
      "Turn your wheels to the left, away from the curb",
    ],
  },
  {
    category: "ADOT",
    question:
      "When no speed limit is posted, the maximum speed in a business or residential area is:",
    correct_answer: "25 mph",
    possible_answers: ["30 mph", "25 mph", "35 mph"],
  },
  {
    category: "ADOT",
    question: "When driving a vehicle, you may:",
    correct_answer: "Talk to more than one passenger in the vehicle",
    possible_answers: [
      "Talk to more than one passenger in the vehicle",
      "Write or read any text-based communication",
      "Watch, record or broadcast video",
    ],
  },
  {
    category: "ADOT",
    question: "If you intend to turn beyond an intersection, you should:",
    correct_answer:
      "Wait to signal your turn until you are in the intersection",
    possible_answers: [
      "Wait to signal your turn until you are in the intersection",
      "Signal your turn as you approach the intersection",
      "Use a hand signal",
    ],
  },
  {
    category: "ADOT",
    question:
      "It is illegal to follow fire vehicles traveling in response to an alarm, within:",
    correct_answer: "500 feet",
    possible_answers: ["500 feet", "200 feet", "300 feet"],
  },
  {
    category: "ADOT",
    question:
      "If you approach a school bus that is picking up or dropping off children, you must:",
    correct_answer:
      "Stop until the bus is moving or the stop sign arm is no longer extended",
    possible_answers: [
      "Stop and then proceed with caution",
      "Stop until the bus is moving or the stop sign arm is no longer extended",
      "Slow and yield the right-of-way to all pedestrians",
    ],
    img: "./assets/ADOT/Test1Q16.jpg",
  },
  {
    category: "ADOT",
    question: "This hand signal means:",
    correct_answer: "Left turn",
    possible_answers: ["Right turn", "Stopping or slowing down", "Left turn"],
    img: "./assets/ADOT/Test1Q17.jpg",
  },
  {
    category: "ADOT",
    question: "It is safe to return to your lane after passing when:",
    correct_answer:
      "You can see both headlights of the vehicle in your inside rearview mirror",
    possible_answers: [
      "You can see both headlights of the vehicle in your inside rearview mirror",
      "The driver you just passed signals you over",
      "When you can see the driver in your side mirror",
    ],
    img: "./assets/ADOT/Test1Q18.jpg",
  },
  {
    category: "ADOT",
    question: "If you are parking downhill, you should:",
    correct_answer:
      "Turn your wheels to the right, toward the edge of the road",
    possible_answers: [
      "Keep your wheels straight ahead",
      "Turn your wheels to the left, away from the edge of the road",
      "Turn your wheels to the right, toward the edge of the road",
    ],
  },
  {
    category: "ADOT",
    question: "Before you make a turn, use your turn signals:",
    correct_answer: "For at least 4 seconds",
    possible_answers: [
      "For at least 500 feet",
      "For at least 4 seconds",
      "Only when other vehicles can be seen on the road",
    ],
  },
  {
    category: "ADOT",
    question: "It is illegal to park if a crosswalk is within:",
    correct_answer: "20 feet",
    possible_answers: ["20 feet", "10 feet", "15 feet"],
  },
  {
    category: "ADOT",
    question: "Before you turn, you must signal continuously for at least:",
    correct_answer: "100 feet",
    possible_answers: ["50 feet", "100 feet", "75 feet"],
  },
  {
    category: "ADOT",
    question: "This hand signal means:",
    correct_answer: "Right turn",
    possible_answers: ["Stopping or slowing down", "Left turn", "Right turn"],
    img: "./assets/ADOT/Test1Q23.jpg",
  },
  {
    category: "ADOT",
    question:
      "The wheelchair symbol in a parking space means that it is reserved for disabled persons:",
    correct_answer: "With no exceptions",
    possible_answers: [
      "But may be used by any driver if no other space is available",
      "But may be used by any driver for loading and unloading",
      "With no exceptions",
    ],
    img: "./assets/ADOT/Test1Q24.jpg",
  },
  {
    category: "ADOT",
    question:
      "The white car will turn left. The black car will go straight. Which has the right-of-way?:",
    correct_answer: "Black car",
    possible_answers: ["Black car", "White car", "Neither car"],
    img: "./assets/ADOT/Test1Q25.jpg",
  },
  {
    category: "ADOT",
    question: "To make a left turn, you should turn into:",
    correct_answer: "Lane 2",
    possible_answers: ["Lane 1", "Lane 2", "Either lane 1 or lane 2"],
    img: "./assets/ADOT/Test1Q26.jpg",
  },
  {
    category: "ADOT",
    question: "It is illegal to park if a fire hydrant is within:",
    correct_answer: "15 feet",
    possible_answers: ["15 feet", "5 feet", "10 feet"],
  },
  {
    category: "ADOT",
    question:
      "A school bus with flashing lights has stopped on a divided highway. Who must stop?:",
    correct_answer: "Cars 2 and 3",
    possible_answers: ["Cars 1 and 2", "Car 1 only", "Cars 2 and 3"],
    img: "./assets/ADOT/Test1Q28.jpg",
  },
  {
    category: "ADOT",
    question: "If you are parking uphill and there is no curb, you should:",
    correct_answer:
      "Turn your wheels to the right, toward the edge of the road",
    possible_answers: [
      "Turn your wheels to the right, toward the edge of the road",
      "Turn your wheels to the left, away from the edge of the road",
      "Keep your wheels straight ahead",
    ],
  },
  {
    category: "ADOT",
    question: "This sign means:",
    correct_answer: "Slippery when wet",
    possible_answers: ["Curves ahead", "Slippery when wet", "Hill ahead"],
    img: "./assets/ADOT/Test1Q30.jpg",
  },
  {
    category: "ADOT",
    question:
      "When observing law enforcement lights and/or sirens activated behind you, drivers should:",
    correct_answer: "Immediately yield to the right side of the roadway",
    possible_answers: [
      "Immediately yield to the right side of the roadway",
      "Accelerate",
      "Brake immediately",
    ],
  },
  {
    category: "ADOT",
    question: "When stopped by law enforcement, drivers should:",
    correct_answer: "All of the above",
    possible_answers: [
      "Put the car in park and remain in the vehicle",
      "Keep your seatbelt fastened and hands on the steering wheel in a visible location",
      "All of the above",
    ],
  },
  {
    category: "ADOT",
    question:
      "When stopped by law enforcement, if there is a firearm in the vehicle, the driver should:",
    correct_answer: "All of the above",
    possible_answers: [
      "Keep your hands on the steering wheel in a visible location",
      "If requested, let the officer know that you have a firearm in the vehicle and where the firearm is located.",
      "All of the above",
    ],
  },
  {
    category: "ADOT",
    question:
      "Signing for or accepting a citation from a law enforcement officer:",
    correct_answer: "All of the above",
    possible_answers: [
      "Is not an admission of guilt or responsibility",
      "Is a promise to appear in the case of a criminal violation",
      "All of the above",
    ],
  },
  {
    category: "ADOT",
    question: "What do you do after a non-injury, fender bender collision?",
    correct_answer:
      "A driver involved in a minor crash without injuries, should remove the vehicle from the roadway (Quick Clearance) if it is operable and can be moved safely.",
    possible_answers: [
      "A driver involved in a minor crash without injuries, should remove the vehicle from the roadway (Quick Clearance) if it is operable and can be moved safely.",
      "Stay put and wait for emergency responders.",
      "Immediately check your car for damage.",
    ],
  },
  // ADOT Practice Test 2
  {
    category: "ADOT",
    question: "A sign with this shape means:",
    correct_answer: "Speed and direction regulation",
    possible_answers: [
      "Yield right-of-way",
      "Speed and direction regulation",
      "Railroad crossing",
    ],
    img: "./assets/ADOT/Test2Q1.jpg",
  },
  {
    category: "ADOT",
    question: "A red painted curb means you may:",
    correct_answer: "Not stop, stand or park",
    possible_answers: [
      "Stop to load or unload only",
      "Not stop, stand or park",
      "Stop to pick up or drop off passengers only",
    ],
  },
  {
    category: "ADOT",
    question: "A green lighted arrow on a traffic light means you may:",
    correct_answer: "Proceed in the direction of the arrow without stopping",
    possible_answers: [
      "Proceed in the direction of the arrow after you have come to a complete stop",
      "Not proceed in the direction of the arrow",
      "Proceed in the direction of the arrow without stopping",
    ],
  },
  {
    category: "ADOT",
    question: "A sign with this shape means:",
    correct_answer: "Warning",
    possible_answers: ["Warning", "Railroad crossing", "Yield right-of-way"],
    img: "./assets/ADOT/Test2Q4.jpg",
  },
  {
    category: "ADOT",
    question:
      "You are approaching an intersection where the lighted arrow has just changed to yellow:",
    correct_answer: "You must stop and wait for the light to turn green",
    possible_answers: [
      "You must stop and wait for the light to turn green",
      "You should slow down and turn with caution",
      "You may turn only if you can clear the intersection before the light changes to red",
    ],
  },
  {
    category: "ADOT",
    question: "Unless prohibited by a sign, a left turn on red is permitted:",
    correct_answer: "From a one-way road to a one-way road",
    possible_answers: [
      "Except in school zones",
      "From a two-way road to a one-way road",
      "From a one-way road to a one-way road",
    ],
  },
  {
    category: "ADOT",
    question: "This sign means:",
    correct_answer: "U-turn is not permitted",
    possible_answers: [
      "Wrong Way",
      "U-turn is not permitted",
      "Left turn is not permitted",
    ],
    img: "./assets/ADOT/Test2Q7.jpg",
  },
  {
    category: "ADOT",
    question: "A broken yellow line in the middle of the road means:",
    correct_answer: "Passing is permitted in either direction",
    possible_answers: [
      "No passing is permitted in either direction",
      "Passing is permitted in either direction",
      "School zone",
    ],
  },
  {
    category: "ADOT",
    question: "This sign means:",
    correct_answer: "School crossing",
    possible_answers: [
      "Pedestrians prohibited",
      "Pedestrian crossing",
      "School crossing",
    ],
    img: "./assets/ADOT/Test2Q9.jpg",
  },
  {
    category: "ADOT",
    question: "This sign means:",
    correct_answer: "Divided highway ends",
    possible_answers: [
      "Divided highway ends",
      "Lane ends ahead",
      "Divided highway begins",
    ],
    img: "./assets/ADOT/Test2Q10.jpg",
  },
  {
    category: "ADOT",
    question: "A flashing red traffic light at an intersection means the:",
    correct_answer: "Same as a Stop sign",
    possible_answers: [
      "Same as a Stop sign",
      "Light is about to turn green",
      "Same as a Stop light",
    ],
  },
  {
    category: "ADOT",
    question: "A sign with this shape means:",
    correct_answer: "Railroad warning",
    possible_answers: [
      "Speed and direction regulation",
      "Railroad warning",
      "Stop",
    ],
    img: "./assets/ADOT/Test2Q12.jpg",
  },
  {
    category: "ADOT",
    question: "A yellow line in the middle of the road means:",
    correct_answer: "Two-way traffic",
    possible_answers: ["Two-way traffic", "School zone", "One-way traffic"],
  },
  {
    category: "ADOT",
    question: "This sign means:",
    correct_answer: "No left turn permitted",
    possible_answers: [
      "Road turns sharply to the left",
      "No left turn permitted",
      "Left lane must turn left",
    ],
    img: "./assets/ADOT/Test2Q14.jpg",
  },
  {
    category: "ADOT",
    question:
      "A broken yellow line alongside a solid yellow line in the middle of the road means:",
    correct_answer: "You may pass if the broken line is on your side",
    possible_answers: [
      "You may pass if the solid line is on your side",
      "You may pass if the broken line is on your side",
      "No passing is permitted in either direction",
    ],
  },
  {
    category: "ADOT",
    question: "A sign with this shape means:",
    correct_answer: "Yield right-of-way",
    possible_answers: ["Stop", "Yield right-of-way", "Speed limit"],
    img: "./assets/ADOT/Test2Q16.jpg",
  },
  {
    category: "ADOT",
    question: "This sign means:",
    correct_answer: "Pedestrian crossing",
    possible_answers: [
      "Pedestrian crossing",
      "School crossing",
      "Construction workers ahead",
    ],
    img: "./assets/ADOT/Test2Q17.jpg",
  },
  {
    category: "ADOT",
    question:
      "You are approaching an intersection where the traffic light has just changed to yellow:",
    correct_answer: "You must stop and wait for the light to change to green",
    possible_answers: [
      "You should slow down and proceed with caution",
      "You must stop and wait for the light to change to green",
      "You may proceed only if you can clear the intersection before the light changes to red",
    ],
  },
  {
    category: "ADOT",
    question: "This sign means:",
    correct_answer: "No right turn permitted",
    possible_answers: [
      "Road turns sharply to the right",
      "No right turn permitted",
      "Left lane must turn right",
    ],
    img: "./assets/ADOT/Test2Q19.jpg",
  },
  {
    category: "ADOT",
    question: "This sign means:",
    correct_answer: "Two-way traffic",
    possible_answers: [
      "Two lanes ahead",
      "Divided highway begins",
      "Two-way traffic",
    ],
    img: "./assets/ADOT/Test2Q20.jpg",
  },
  {
    category: "ADOT",
    question: "A broken white line in the middle of the road means:",
    correct_answer: "Traffic on both sides is moving in the same direction",
    possible_answers: [
      "Traffic on both sides is moving in the same direction",
      "No passing in either direction",
      "Traffic is moving in opposite directions",
    ],
  },
  {
    category: "ADOT",
    question: "This sign means:",
    correct_answer: "Traffic merging",
    possible_answers: [
      "Lane ends",
      "Traffic merging",
      "Left lane must go straight",
    ],
    img: "./assets/ADOT/Test2Q22.jpg",
  },
  {
    category: "ADOT",
    question: "A flashing red traffic light at an intersection means you must:",
    correct_answer: "Stop, check for traffic, then proceed with caution",
    possible_answers: [
      "Stop and wait for the light to change to green",
      "Slow down, check for traffic, then proceed with caution",
      "Stop, check for traffic, then proceed with caution",
    ],
  },
  {
    category: "ADOT",
    question: "A sign with this shape means:",
    correct_answer: "No passing zone",
    possible_answers: [
      "Right turn permitted on red",
      "No passing zone",
      "Railroad crossing",
    ],
    img: "./assets/ADOT/Test2Q24.jpg",
  },
  {
    category: "ADOT",
    question: "A sign with this shape means:",
    correct_answer: "Stop",
    possible_answers: ["Railroad crossing", "Yield right-of-way", "Stop"],
    img: "./assets/ADOT/Test2Q25.jpg",
  },
  {
    category: "ADOT",
    question: "A right turn on red is allowed:",
    correct_answer: "Except where prohibited by a sign",
    possible_answers: [
      "Only where indicated by a sign",
      "Except where prohibited by a sign",
      "Only on a divided road",
    ],
  },
  {
    category: "ADOT",
    question: "A flashing yellow light at an intersection means you must:",
    correct_answer: "Slow down, check for traffic, then proceed with caution",
    possible_answers: [
      "Stop and wait for the light to change to green",
      "Stop, check for traffic, then proceed with caution",
      "Slow down, check for traffic, then proceed with caution",
    ],
  },
  {
    category: "ADOT",
    question: "This sign means:",
    correct_answer: "You may turn left or go straight",
    possible_answers: [
      "You may turn left or go straight",
      "Merging traffic",
      "Divided highway",
    ],
    img: "./assets/ADOT/Test2Q28.jpg",
  },
  {
    category: "ADOT",
    question: "A red lighted arrow on a traffic light means:",
    correct_answer:
      "Stop and wait for the arrow to change to green before turning",
    possible_answers: [
      "No turn permitted",
      "Stop, check for traffic and turn with caution",
      "Stop and wait for the arrow to change to green before turning",
    ],
  },
  {
    category: "ADOT",
    question: "A double, solid yellow line in the middle of the road means:",
    correct_answer: "No passing in either direction",
    possible_answers: [
      "You are permitted to pass",
      "No passing in either direction",
      "Curve ahead",
    ],
  },
  // ADOT Test 3
  {
    category: "ADOT",
    question:
      "When following a vehicle at night, lower your high beam headlights when you are within:",
    correct_answer: "200 feet",
    possible_answers: ["300 feet", "100 feet", "200 feet"],
  },
  {
    category: "ADOT",
    question: "When entering a freeway, you should not:",
    correct_answer: "Cross a solid line",
    possible_answers: [
      "Use your turn signal",
      "Match the speed of the traffic in the right lane",
      "Cross a solid line",
    ],
    img: "./assets/ADOT/Test3Q2.jpg",
  },
  {
    category: "ADOT",
    question: "To avoid the glare from oncoming headlights:",
    correct_answer:
      "Glance back and forth between the side of the road and straight ahead",
    possible_answers: [
      "Focus your eyes on the center line of the road",
      "Glance back and forth between the side of the road and straight ahead",
      "Focus your eyes on the side of the road",
    ],
  },
  {
    category: "ADOT",
    question: "If your vehicle begins to hydroplane you should:",
    correct_answer: "Release the accelerator",
    possible_answers: [
      "Release the accelerator",
      "Pull off the road immediately and slow down gradually",
      "Pump the brakes",
    ],
  },
  {
    category: "ADOT",
    question:
      "You should avoid the right lane of the freeway during rush hour:",
    correct_answer: "To leave room for vehicles entering and exiting",
    possible_answers: [
      "To allow emergency vehicles to pass",
      "Because it is the most likely place for accidents",
      "To leave room for vehicles entering and exiting",
    ],
  },
  {
    category: "ADOT",
    question: "Switch to low beams when oncoming traffic is within:",
    correct_answer: "500 feet",
    possible_answers: ["750 feet", "300 feet", "500 feet"],
  },
  {
    category: "ADOT",
    question: "When driving on wet roads you should:",
    correct_answer: "Reduce your speed",
    possible_answers: [
      "Reduce your speed",
      "Pump your brakes occasionally",
      "Switch to low beam headlights",
    ],
  },
  {
    category: "ADOT",
    question: "If you have a tire blowout:",
    correct_answer: "Do not brake, but slow down and pull off the road",
    possible_answers: [
      "Pump the brakes rapidly and pull off the road",
      "Do not brake, but slow down and pull off the road",
      "Turn the wheel in the direction of the skid",
    ],
  },
  {
    category: "ADOT",
    question: "If you drive in fog, you should turn on the:",
    correct_answer: "Low beam headlights",
    possible_answers: [
      "Low beam headlights",
      "Parking lights",
      "High beam headlights",
    ],
  },
  {
    category: "ADOT",
    question: "If you come upon a severe dust storm, you should:",
    correct_answer: "Reduce speed and pull off the road",
    possible_answers: [
      "Maintain your speed and don’t change lanes",
      "Turn on your headlights",
      "Reduce speed and pull off the road",
    ],
  },
  {
    category: "ADOT",
    question: "When you merge onto a freeway, you should be driving:",
    correct_answer: "At the same speed as the traffic in the right lane",
    possible_answers: [
      "At the legal speed limit on the freeway",
      "At the same speed as the traffic in the right lane",
      "About 10 mph slower than the speed limit",
    ],
  },
  {
    category: "ADOT",
    question: "The best way to bring your vehicle out of a skid is to:",
    correct_answer: "Turn the wheel in the direction of the skid",
    possible_answers: [
      "Turn the wheel in the direction of the skid",
      "Turn the wheel away from the direction of the skid",
      "Pump the brakes",
    ],
  },
  {
    category: "ADOT",
    question:
      "If you are in the black car, the most difficult car for you to see is:",
    correct_answer: "Car 2",
    possible_answers: ["Car 3", "Car 2", "Car 1"],
    img: "./assets/ADOT/Test3Q13.jpg",
  },
  {
    category: "ADOT",
    question:
      "You should leave enough space between you and the vehicle directly in front of you:",
    correct_answer: "To allow for a sudden stop",
    possible_answers: [
      "To stay out of the other driver's blind spot",
      "So the other driver can see both your headlights in the rearview mirror",
      "To allow for a sudden stop",
    ],
  },
  {
    category: "ADOT",
    question:
      "When changing lanes, check your side mirrors for other traffic and:",
    correct_answer: "Turn your head quickly and look over your shoulder",
    possible_answers: [
      "Slow down by at least one third",
      "Check the inside rearview mirror",
      "Turn your head quickly and look over your shoulder",
    ],
  },
  {
    category: "ADOT",
    question:
      "To keep aware of the position of traffic behind you, it is best to:",
    correct_answer: "Check your rearview mirror often",
    possible_answers: [
      "Turn your head and look out the rear window",
      "Check your rearview mirror often",
      "Create a space cushion around you",
    ],
  },
  {
    category: "ADOT",
    question: "The driver of this vehicle has a 'blind spot' in:",
    correct_answer: "Areas 1 and 3",
    possible_answers: ["Areas 1 and 3", "Area 2", "Areas 1 and 2"],
    img: "./assets/ADOT/Test3Q17.jpg",
  },
  {
    category: "ADOT",
    question:
      "Normally, the distance from you to the vehicle ahead should be at least equivalent to:",
    correct_answer: "3 seconds",
    possible_answers: ["5 seconds", "3 seconds", "2 seconds"],
  },
  {
    category: "ADOT",
    question:
      "If you come to an intersection and your view to the side is blocked, you should:",
    correct_answer:
      "Stop, then inch forward until you can see clearly in both directions",
    possible_answers: [
      "Stop, then inch forward until you can see clearly in both directions",
      "Maintain speed and look both ways",
      "Slow down and look both ways",
    ],
  },
  {
    category: "ADOT",
    question:
      "You are required by law to notify the Motor Vehicle Division of a change of address within:",
    correct_answer: "10 days",
    possible_answers: ["10 days", "30 days", "6 months"],
  },
  {
    category: "ADOT",
    question:
      "Penalties for the first conviction for driving under the influence are:",
    correct_answer:
      "10 days jail, $1,250, alcohol treatment, community service and ignition interlock.",
    possible_answers: [
      "90 days jail, $3,000, alcohol treatment, community service and ignition interlock.",
      "10 days jail, $1,250, alcohol treatment, community service and ignition interlock.",
      "30 days jail, $1,500, alcohol treatment, community service and ignition interlock.",
    ],
  },
  {
    category: "ADOT",
    question:
      "Penalties for the second conviction for driving under the extreme influence are:",
    correct_answer:
      "120 days jail, $3,250, 1 year revocation, alcohol treatment, community service and ignition interlock",
    possible_answers: [
      "30 days jail, $750, 1 year revocation, alcohol treatment, community service and ignition interlock",
      "60 days jail, $1,500, 90 day suspension, alcohol treatment, community service and ignition interlock",
      "120 days jail, $3,250, 1 year revocation, alcohol treatment, community service and ignition interlock",
    ],
  },
  {
    category: "ADOT",
    question:
      "You are driving under the influence if your blood alcohol concentration is:",
    correct_answer:
      "0.08% or above (0.04 if the vehicle requires a commercial license)",
    possible_answers: [
      "0.08% or above (0.04 if the vehicle requires a commercial license)",
      "0.80% or above (0.40 if the vehicle requires a commercial license)",
      "0.10% or above (0.04 if the vehicle requires a commercial license)",
    ],
  },
  {
    category: "ADOT",
    question:
      "If under age 21, your license may be suspended if your blood alcohol concentration is:",
    correct_answer: "Any amount",
    possible_answers: ["0.10% or above", "0.05% or above", "Any amount"],
  },
  {
    category: "ADOT",
    question:
      "You are driving under the extreme influence if your blood alcohol concentration is:",
    correct_answer: "0.15% or above",
    possible_answers: ["0.18% or above", "0.28% or above", "0.15% or above"],
  },
  {
    category: "ADOT",
    question: "Bicyclists should:",
    correct_answer: "Ride with the flow of traffic",
    possible_answers: [
      "Ride facing traffic",
      "Ride with the flow of traffic",
      "Ride on the sidewalk",
    ],
  },
  {
    category: "ADOT",
    question:
      "When passing a bicycle traveling in the same direction, leave a distance of at least:",
    correct_answer: "3 feet",
    possible_answers: ["3 feet", "6 feet", "10 feet"],
  },
  {
    category: "ADOT",
    question: "Bicyclists must:",
    correct_answer: "Obey the same traffic laws as motor vehicles",
    possible_answers: [
      "Stay in the right lane at all times",
      "Obey the same traffic laws as motor vehicles",
      "Never pass motor vehicles",
    ],
  },
  {
    category: "ADOT",
    question:
      "It is illegal to follow fire vehicles traveling in response to an alarm, within:",
    correct_answer: "500 feet",
    possible_answers: ["200 feet", "300 feet", "500 feet"],
  },
  {
    category: "ADOT",
    question: "The Arizona Distracted Driver law prohibits:",
    correct_answer: "Holding or supporting a wireless device",
    possible_answers: [
      "Holding or supporting a wireless device",
      "Having another person in your car",
      "Chewing gum",
    ],
  },
];

const testing = (arr) => {
  let counter = 0;
  let counting = 0;
  const canva = document.querySelector("canvas");
  const modal = document.querySelector("#modal");
  const scoreCorrect = document.querySelector(".correct");
  const scoreCounter = document.querySelector(".counter");
  const question = document.querySelector(".question");
  const choices = document.querySelector(".multiple-choices");
  const image = document.querySelector(".image");
  const exit = document.querySelector(".exit");

  arr = arr.slice().sort(() => Math.random() - 0.5);
  arr = arr.splice(0, 25);

  const run = () => {
    if (Object.hasOwn(arr[counter], "img")) {
      image.setAttribute("src", `${arr[counter].img}`);
      if (image.classList.contains("hidden")) {
        image.classList.remove("hidden");
      }
    } else {
      if (!image.classList.contains("hidden")) {
        image.classList.add("hidden");
      }
    }

    scoreCorrect.textContent = `${counting}`;
    scoreCounter.textContent = `${counter + 1}`;
    question.textContent = arr[counter].question;
    choices.innerHTML = arr[counter].possible_answers
      .map((item) => {
        return `<li>${item}</li>`;
      })
      .join("");

    document.querySelectorAll("li").forEach((c) => {
      c.addEventListener("click", () => {
        if (c.textContent.trim() === arr[counter].correct_answer) {
          counting++;
          scoreCorrect.textContent = `${counting}`;
        }
        counter++;
        if (counter === arr.length) {
          modal.innerHTML = `
            <span class="exit" onclick="location.reload(true)">X</span>
            <h1 class="score">
            <span class="correct">${counting}</span>/<span class="counter">${counter}</span>
            </h1>
            <h1 class="final-results">Final Result</h1>
            <h1 class="final-percentage">${Math.trunc(
              (counting * 100) / counter
            )}%</h1>
            <small class="final-percentage">**we need more than 70% to pass**</small>
            `;
        }

        run();
      });
    });
  };

  run();

  exit.addEventListener("click", () => {
    canva.classList.toggle("hidden");
    modal.classList.toggle("hidden");
  });

  canva.addEventListener("click", () => {
    modal.classList.toggle("hidden");
    canva.classList.toggle("hidden");
  });
};

testing(questions);
