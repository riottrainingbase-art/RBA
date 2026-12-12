import test from "node:test";
import assert from "node:assert/strict";
import {quote,review} from "../lib/japan-experience-review.mjs";
const cases=[
  {
    "name": "tax adjusted example",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": 500000,
      "costYen": 270000,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 270000
    },
    "expected": {
      "status": "REVIEW",
      "profitYen": 144200,
      "depositYen": 275000
    }
  },
  {
    "name": "stress below minimum",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": 500000,
      "costYen": 270000,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 324000
    },
    "expected": {
      "status": "HOLD",
      "reason": "stress_margin",
      "stressedProfitYen": 90200
    }
  },
  {
    "name": "exact minimum",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": 500000,
      "costYen": 289200,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 289200
    },
    "expected": {
      "status": "REVIEW",
      "profitYen": 125000
    }
  },
  {
    "name": "one yen below minimum",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": 500000,
      "costYen": 289201,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 289201
    },
    "expected": {
      "status": "HOLD",
      "reason": "margin"
    }
  },
  {
    "name": "odd yen splits",
    "fn": "quote",
    "input": {
      "grossYen": 550001,
      "netYen": 500000,
      "costYen": 270000,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 270000
    },
    "expected": {
      "depositYen": 275001,
      "balanceYen": 275000
    }
  },
  {
    "name": "missing grossYen",
    "fn": "quote",
    "input": {
      "grossYen": null,
      "netYen": 500000,
      "costYen": 270000,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 270000
    },
    "expected": {
      "status": "HOLD",
      "reason": "unverified_money"
    }
  },
  {
    "name": "missing netYen",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": null,
      "costYen": 270000,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 270000
    },
    "expected": {
      "status": "HOLD",
      "reason": "unverified_money"
    }
  },
  {
    "name": "missing costYen",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": 500000,
      "costYen": null,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 270000
    },
    "expected": {
      "status": "HOLD",
      "reason": "unverified_money"
    }
  },
  {
    "name": "missing feeYen",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": 500000,
      "costYen": 270000,
      "feeYen": null,
      "commissionYen": 55000,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 270000
    },
    "expected": {
      "status": "HOLD",
      "reason": "unverified_money"
    }
  },
  {
    "name": "missing commissionYen",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": 500000,
      "costYen": 270000,
      "feeYen": 30800,
      "commissionYen": null,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 270000
    },
    "expected": {
      "status": "HOLD",
      "reason": "unverified_money"
    }
  },
  {
    "name": "missing stressCostYen",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": 500000,
      "costYen": 270000,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 12,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": null
    },
    "expected": {
      "status": "HOLD",
      "reason": "unverified_money"
    }
  },
  {
    "name": "capacity low",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": 500000,
      "costYen": 270000,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 7,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 270000
    },
    "expected": {
      "status": "HOLD",
      "reason": "capacity"
    }
  },
  {
    "name": "capacity high",
    "fn": "quote",
    "input": {
      "grossYen": 550000,
      "netYen": 500000,
      "costYen": 270000,
      "feeYen": 30800,
      "commissionYen": 55000,
      "participants": 16,
      "minParticipants": 8,
      "maxParticipants": 15,
      "stressCostYen": 270000
    },
    "expected": {
      "status": "HOLD",
      "reason": "capacity"
    }
  },
  {
    "name": "valid deposit review",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "REVIEW"
    }
  },
  {
    "name": "missing evidence adultAuthority",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": false,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence signedScope",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": false,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence taxConfirmed",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": false,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence allCostsConfirmed",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": false,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence capacityConfirmed",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": false,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence venueConfirmed",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": false,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence staffAndBackupConfirmed",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": false,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence safeguardingConfirmed",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": false,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence insuranceConfirmed",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": false,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence refundTermsConfirmed",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": false,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence travelSeparated",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": false,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence cashCoverageConfirmed",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": false,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "missing evidence sourceReconciled",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": false,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "missing_evidence"
    }
  },
  {
    "name": "invalid scope",
    "fn": "review",
    "input": {
      "scope": "outbound",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "invalid currentVersion",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q2",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "invalid currency",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "USD",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "invalid existingContractException",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": true,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "invalid amountYen",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 1,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "approval mismatch",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "balance",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "approval"
    }
  },
  {
    "name": "payment refundOrDispute",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": true,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "payment otherRouteUnresolved",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": true,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "payment pendingOrUnknown",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": true,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "payment reconciled",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": false,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "payment quoteVersion",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q0",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "payment depositCapturedYen",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 275000,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "payment depositRequestExists",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "deposit",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "deposit",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": true,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "balance after deposit",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "balance",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "balance",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 275000,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "REVIEW"
    }
  },
  {
    "name": "balance without deposit",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "balance",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "balance",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 0,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "balance_duplicate_or_mismatch"
    }
  },
  {
    "name": "balance existing request",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "balance",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "balance",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 275000,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": true
      },
      "amountYen": 275000,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD"
    }
  },
  {
    "name": "delivery review with booking",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "delivery",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "delivery",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 275000,
        "balanceCapturedYen": 275000,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 0,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "REVIEW"
    }
  },
  {
    "name": "delivery without booking",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "delivery",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "delivery",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": false,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 275000,
        "balanceCapturedYen": 275000,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 0,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "delivery_not_confirmed"
    }
  },
  {
    "name": "delivery unpaid",
    "fn": "review",
    "input": {
      "scope": "inbound_group",
      "phase": "delivery",
      "caseKey": "synthetic-1",
      "quoteVersion": "Q1",
      "currentVersion": "Q1",
      "currency": "JPY",
      "approval": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "phase": "delivery",
        "approved": true
      },
      "checks": {
        "adultAuthority": true,
        "signedScope": true,
        "taxConfirmed": true,
        "allCostsConfirmed": true,
        "capacityConfirmed": true,
        "venueConfirmed": true,
        "staffAndBackupConfirmed": true,
        "safeguardingConfirmed": true,
        "insuranceConfirmed": true,
        "refundTermsConfirmed": true,
        "travelSeparated": true,
        "cashCoverageConfirmed": true,
        "sourceReconciled": true,
        "bookingApproved": true,
        "bookingConfirmed": true,
        "finalSafetyConfirmed": true
      },
      "payment": {
        "caseKey": "synthetic-1",
        "quoteVersion": "Q1",
        "currency": "JPY",
        "reconciled": true,
        "refundOrDispute": false,
        "otherRouteUnresolved": false,
        "pendingOrUnknown": false,
        "depositCapturedYen": 275000,
        "balanceCapturedYen": 0,
        "depositRequestExists": false,
        "balanceRequestExists": false
      },
      "amountYen": 0,
      "existingContractException": false,
      "quoteInput": {
        "grossYen": 550000,
        "netYen": 500000,
        "costYen": 270000,
        "feeYen": 30800,
        "commissionYen": 55000,
        "participants": 12,
        "minParticipants": 8,
        "maxParticipants": 15,
        "stressCostYen": 270000
      }
    },
    "expected": {
      "status": "HOLD",
      "reason": "delivery_not_confirmed"
    }
  }
];
for(const c of cases)test(c.name,()=>{const result=(c.fn==="quote"?quote:review)(c.input);for(const [k,v] of Object.entries(c.expected))assert.equal(result[k],v,k);});
