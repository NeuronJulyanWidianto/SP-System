#!/bin/bash

# Employee Sanction Management API - Test Script
# This script tests all API endpoints with sample data

BASE_URL="http://localhost:3000"
SANCTION_ID=""

echo "=========================================="
echo "Employee Sanction Management API Tests"
echo "=========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
RED='\033[0;31m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Test 1: Health Check
echo -e "${BLUE}Test 1: Health Check${NC}"
echo "GET $BASE_URL/health"
curl -s -X GET "$BASE_URL/health" | jq .
echo ""
echo "=========================================="
echo ""

# Test 2: Create Sanction - Valid Data
echo -e "${BLUE}Test 2: Create Sanction (Valid)${NC}"
echo "POST $BASE_URL/api/sanctions"
RESPONSE=$(curl -s -X POST "$BASE_URL/api/sanctions" \
  -H "Content-Type: application/json" \
  -d '{
    "nik": "12345",
    "employeeName": "John Doe",
    "violationYear": 2024,
    "sanctionType": "SP1",
    "warningLetterNumber": "WL-2024-001",
    "violationDescription": "Repeated late attendance without valid reason"
  }')
echo "$RESPONSE" | jq .
SANCTION_ID=$(echo "$RESPONSE" | jq -r '.data.id')
echo ""
echo "=========================================="
echo ""

# Test 3: Create Sanction - Missing Field
echo -e "${BLUE}Test 3: Create Sanction (Missing NIK - Should Fail)${NC}"
echo "POST $BASE_URL/api/sanctions"
curl -s -X POST "$BASE_URL/api/sanctions" \
  -H "Content-Type: application/json" \
  -d '{
    "employeeName": "Jane Smith",
    "violationYear": 2024,
    "sanctionType": "SP2",
    "warningLetterNumber": "WL-2024-002",
    "violationDescription": "Unprofessional conduct"
  }' | jq .
echo ""
echo "=========================================="
echo ""

# Test 4: Create Sanction - Invalid Enum
echo -e "${BLUE}Test 4: Create Sanction (Invalid Sanction Type - Should Fail)${NC}"
echo "POST $BASE_URL/api/sanctions"
curl -s -X POST "$BASE_URL/api/sanctions" \
  -H "Content-Type: application/json" \
  -d '{
    "nik": "67890",
    "employeeName": "Jane Smith",
    "violationYear": 2024,
    "sanctionType": "INVALID",
    "warningLetterNumber": "WL-2024-003",
    "violationDescription": "Test violation"
  }' | jq .
echo ""
echo "=========================================="
echo ""

# Test 5: Create Another Valid Sanction
echo -e "${BLUE}Test 5: Create Another Sanction (SP2)${NC}"
echo "POST $BASE_URL/api/sanctions"
curl -s -X POST "$BASE_URL/api/sanctions" \
  -H "Content-Type: application/json" \
  -d '{
    "nik": "67890",
    "employeeName": "Jane Smith",
    "violationYear": 2024,
    "sanctionType": "SP2",
    "warningLetterNumber": "WL-2024-004",
    "violationDescription": "Unprofessional conduct in the workplace"
  }' | jq .
echo ""
echo "=========================================="
echo ""

# Test 6: Create Duplicate Warning Letter
echo -e "${BLUE}Test 6: Create Duplicate (Should Fail)${NC}"
echo "POST $BASE_URL/api/sanctions"
curl -s -X POST "$BASE_URL/api/sanctions" \
  -H "Content-Type: application/json" \
  -d '{
    "nik": "99999",
    "employeeName": "Test User",
    "violationYear": 2024,
    "sanctionType": "SP1",
    "warningLetterNumber": "WL-2024-001",
    "violationDescription": "Test"
  }' | jq .
echo ""
echo "=========================================="
echo ""

# Test 7: Get All Sanctions
echo -e "${BLUE}Test 7: Get All Sanctions${NC}"
echo "GET $BASE_URL/api/sanctions"
curl -s -X GET "$BASE_URL/api/sanctions" | jq .
echo ""
echo "=========================================="
echo ""

# Test 8: Get Single Sanction
if [ ! -z "$SANCTION_ID" ]; then
  echo -e "${BLUE}Test 8: Get Single Sanction${NC}"
  echo "GET $BASE_URL/api/sanctions/$SANCTION_ID"
  curl -s -X GET "$BASE_URL/api/sanctions/$SANCTION_ID" | jq .
  echo ""
  echo "=========================================="
  echo ""
fi

# Test 9: Get Non-existent Sanction
echo -e "${BLUE}Test 9: Get Non-existent Sanction (Should Fail)${NC}"
echo "GET $BASE_URL/api/sanctions/non-existent-id"
curl -s -X GET "$BASE_URL/api/sanctions/non-existent-id" | jq .
echo ""
echo "=========================================="
echo ""

# Test 10: Update Sanction Status - Approve
if [ ! -z "$SANCTION_ID" ]; then
  echo -e "${BLUE}Test 10: Update Sanction Status to APPROVED${NC}"
  echo "PATCH $BASE_URL/api/sanctions/$SANCTION_ID/status"
  curl -s -X PATCH "$BASE_URL/api/sanctions/$SANCTION_ID/status" \
    -H "Content-Type: application/json" \
    -d '{
      "status": "APPROVED"
    }' | jq .
  echo ""
  echo "=========================================="
  echo ""
fi

# Test 11: Update Status - Invalid
if [ ! -z "$SANCTION_ID" ]; then
  echo -e "${BLUE}Test 11: Update with Invalid Status (Should Fail)${NC}"
  echo "PATCH $BASE_URL/api/sanctions/$SANCTION_ID/status"
  curl -s -X PATCH "$BASE_URL/api/sanctions/$SANCTION_ID/status" \
    -H "Content-Type: application/json" \
    -d '{
      "status": "INVALID_STATUS"
    }' | jq .
  echo ""
  echo "=========================================="
  echo ""
fi

# Test 12: Update Status - Reject
if [ ! -z "$SANCTION_ID" ]; then
  echo -e "${BLUE}Test 12: Update Sanction Status to REJECTED${NC}"
  echo "PATCH $BASE_URL/api/sanctions/$SANCTION_ID/status"
  curl -s -X PATCH "$BASE_URL/api/sanctions/$SANCTION_ID/status" \
    -H "Content-Type: application/json" \
    -d '{
      "status": "REJECTED"
    }' | jq .
  echo ""
  echo "=========================================="
  echo ""
fi

# Test 13: Create Sanctions with All Types
echo -e "${BLUE}Test 13: Create Sanctions with All Sanction Types${NC}"
for type in "NONE" "SP1" "SP2" "SP3"; do
  echo "Creating sanction with type: $type"
  curl -s -X POST "$BASE_URL/api/sanctions" \
    -H "Content-Type: application/json" \
    -d "{
      \"nik\": \"TEST-$type\",
      \"employeeName\": \"Test $type Employee\",
      \"violationYear\": 2024,
      \"sanctionType\": \"$type\",
      \"warningLetterNumber\": \"WL-2024-$type\",
      \"violationDescription\": \"Test violation for $type\"
    }" | jq -c '{success: .success, sanctionType: .data.sanctionType}'
done
echo ""
echo "=========================================="
echo ""

# Final: Get All Sanctions to See Results
echo -e "${BLUE}Final: Get All Sanctions (Final State)${NC}"
echo "GET $BASE_URL/api/sanctions"
curl -s -X GET "$BASE_URL/api/sanctions" | jq '.data | length' | xargs -I {} echo "Total sanctions created: {}"
echo ""

echo -e "${GREEN}=========================================="
echo "All Tests Completed!"
echo "==========================================${NC}"
echo ""
echo "Note: Check the responses above for success/failure"
echo "Expected failures are marked with (Should Fail)"
