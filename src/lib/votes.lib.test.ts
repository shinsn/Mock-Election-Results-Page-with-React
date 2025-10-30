import { describe, test, expect } from 'vitest';
import { getVoteResults } from './votes.lib';
import { getWinner } from './votes.lib';


const votes = [
    { voterId: 1, voterName: "Alice", candidateId: 101, voteDate: "2024-10-10T08:30:00Z" },
    { voterId: 2, voterName: "Bob", candidateId: 101, voteDate: "2024-10-10T08:45:00Z" },
    { voterId: 3, voterName: "Charlie", candidateId: 102, voteDate: "2024-10-11T09:00:00Z" },
];

const votes_case_2 = [
    { voterId: 1, voterName: "Alice", candidateId: 101, voteDate: "2024-10-10T08:30:00Z" },
    { voterId: 2, voterName: "Bob", candidateId: 101, voteDate: "2024-10-10T08:45:00Z" },
    { voterId: 3, voterName: "Charlie", candidateId: 102, voteDate: "2024-10-11T09:00:00Z" },
    { voterId: 4, voterName: "Charl", candidateId: 102, voteDate: "2024-10-11T09:00:00Z" },
    { voterId: 5, voterName: "Char", candidateId: 104, voteDate: "2024-10-11T09:00:00Z" },
    { voterId: 6, voterName: "Cha", candidateId: 101, voteDate: "2024-10-11T09:00:00Z" },
];

const votes_case_3 = [
    { voterId: 3, voterName: "Charlie", candidateId: 102, voteDate: "2024-10-11T09:00:00Z" },
    { voterId: 4, voterName: "Charl", candidateId: 102, voteDate: "2024-10-11T09:00:00Z" },
    { voterId: 5, voterName: "Char", candidateId: 104, voteDate: "2024-10-11T09:00:00Z" },
    { voterId: 6, voterName: "Cha", candidateId: 101, voteDate: "2024-10-11T09:00:00Z" },
    { voterId: 1, voterName: "Alice", candidateId: 104, voteDate: "2024-10-10T08:30:00Z" },
    { voterId: 2, voterName: "Bob", candidateId: 104, voteDate: "2024-10-10T08:45:00Z" },
];


describe('getVoteResults()', () => {
    test('passes with 3 candidates with 2 unique candidates', () => {
        expect(getVoteResults(votes)).toEqual(
            {
                totalVotes: 3,
                candidates: [
                { candidateId: 101, votes: 2 },
                { candidateId: 102, votes: 1 }
                ]
            }
        )
    })
    test('passes with more than 5 candidates with ', () => {
        expect(getVoteResults(votes_case_2)).toEqual(
            {
                totalVotes: 6,
                candidates: [
                { candidateId: 101, votes: 3 },
                { candidateId: 102, votes: 2 },
                { candidateId: 104, votes: 1 }
                ]
            }
        )
    })
})


describe('getWinner()', () => {
    test('works with 3 votes, 2 to 1', () => {
        expect(getWinner(votes)).toEqual(
            {
                candidateId: 101,
                receivedVotes: 2,
                totalVotes: 3
            }
        )
    })
    // test('passes when array is empty', () => {
    //     expect(getWinner([])).toThrow("Error! Doesn't work with empty arrays")
    // })
    test('throws error when array is empty', () => {
        expect(() => getWinner([])).toThrow("Error! Doesn't work with empty arrays");
    });
    test('passes when new candidate surpasses votes of first candidate', () => {
        expect(getWinner(votes_case_3)).toEqual(
            {
                candidateId: 104,
                receivedVotes: 3,
                totalVotes: 6
            }
        )
    })
})