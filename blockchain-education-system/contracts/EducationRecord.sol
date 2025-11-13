// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract EducationRecord {
    struct Record {
        string studentName;
        string institution;
        string course;
        string fileHash;
        uint256 timestamp;
        bool verified;
        address uploadedBy;
    }

    mapping(uint256 => Record) public records;
    mapping(address => string) public roles; // Roles: Admin, Institution, Verifier, Student
    uint256 public recordCounter;
    address public admin;

    event RecordUploaded(uint256 recordId, string studentName, string course, address uploadedBy);
    event RecordVerified(uint256 recordId, bool verified, address verifier);
    event RecordRevoked(uint256 recordId, address revokedBy);
    event RoleAssigned(address user, string role);

    modifier onlyAdmin() {
        require(msg.sender == admin, "Only admin can perform this action");
        _;
    }

    modifier onlyInstitution() {
        require(keccak256(abi.encodePacked(roles[msg.sender])) == keccak256(abi.encodePacked("Institution")), "Only institutions can upload records");
        _;
    }

    modifier onlyVerifier() {
        require(keccak256(abi.encodePacked(roles[msg.sender])) == keccak256(abi.encodePacked("Verifier")), "Only verifiers can approve records");
        _;
    }

    constructor() {
        admin = msg.sender;
    }

    function assignRole(address user, string memory role) public onlyAdmin {
        require(bytes(role).length > 0, "Role cannot be empty");
        roles[user] = role;
        emit RoleAssigned(user, role);
    }

    function uploadRecord(string memory studentName, string memory institution, string memory course, string memory fileHash) public onlyInstitution {
        recordCounter++;
        records[recordCounter] = Record(studentName, institution, course, fileHash, block.timestamp, false, msg.sender);
        emit RecordUploaded(recordCounter, studentName, course, msg.sender);
    }

    function verifyRecord(uint256 recordId) public onlyVerifier {
        require(records[recordId].uploadedBy != address(0), "Record does not exist");
        records[recordId].verified = true;
        emit RecordVerified(recordId, true, msg.sender);
    }

    function revokeRecord(uint256 recordId) public onlyAdmin {
        require(records[recordId].uploadedBy != address(0), "Record does not exist");
        delete records[recordId];
        emit RecordRevoked(recordId, msg.sender);
    }

    function getRecord(uint256 recordId) public view returns (string memory, string memory, string memory, string memory, uint256, bool, address) {
        Record memory record = records[recordId];
        return (record.studentName, record.institution, record.course, record.fileHash, record.timestamp, record.verified, record.uploadedBy);
    }
}
