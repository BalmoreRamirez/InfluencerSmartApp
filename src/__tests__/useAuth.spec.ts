/**
 * useAuth tests — validates session management against the auth flow
 * described in claude.md (localStorage-based, role-aware).
 */
import { describe, it, expect, beforeEach } from 'vitest';
import useAuth from '../modules/shared/composables/useAuth';

const auth = useAuth();

beforeEach(() => {
  localStorage.clear();
});

describe('useAuth', () => {
  describe('setSession() / getUser()', () => {
    it('stores and retrieves a user object', () => {
      const user = { id: 'u-1', email: 'test@test.com', company_id: 'company-1' };
      auth.setSession(user, 'company');
      expect(auth.getUser()).toEqual(user);
    });

    it('returns null when no session is set', () => {
      expect(auth.getUser()).toBeNull();
    });

    it('handles corrupted localStorage gracefully (returns null)', () => {
      localStorage.setItem('session.user', '{invalid json}');
      expect(auth.getUser()).toBeNull();
    });
  });

  describe('getRole()', () => {
    it('returns the stored role', () => {
      auth.setSession(null, 'influencer');
      expect(auth.getRole()).toBe('influencer');
    });

    it('returns guest when no role is set', () => {
      expect(auth.getRole()).toBe('guest');
    });

    it('returns company role correctly', () => {
      auth.setSession(null, 'company');
      expect(auth.getRole()).toBe('company');
    });
  });

  describe('clearSession()', () => {
    it('removes session.user and session.role from localStorage', () => {
      auth.setSession({ id: 'u-1' }, 'company');
      auth.clearSession();
      expect(localStorage.getItem('session.user')).toBeNull();
      expect(localStorage.getItem('session.role')).toBeNull();
    });

    it('getUser() returns null after clearSession()', () => {
      auth.setSession({ id: 'u-1' }, 'company');
      auth.clearSession();
      expect(auth.getUser()).toBeNull();
    });

    it('getRole() returns guest after clearSession()', () => {
      auth.setSession(null, 'admin');
      auth.clearSession();
      expect(auth.getRole()).toBe('guest');
    });
  });

  describe('getCompanyId()', () => {
    it('returns company_id from the stored user', () => {
      auth.setSession({ id: 'u-1', company_id: 'company-99' }, 'company');
      expect(auth.getCompanyId()).toBe('company-99');
    });

    it('falls back to company-1 when user has no company_id', () => {
      auth.setSession({ id: 'u-1' }, 'influencer');
      expect(auth.getCompanyId()).toBe('company-1');
    });

    it('falls back to company-1 when no session exists', () => {
      expect(auth.getCompanyId()).toBe('company-1');
    });
  });

  describe('role-based routing state', () => {
    it('company user has company_id and role=company', () => {
      const user = { id: 'u-co', email: 'empresa@gmail.com', company_id: 'company-1' };
      auth.setSession(user, 'company');
      expect(auth.getRole()).toBe('company');
      expect(auth.getCompanyId()).toBe('company-1');
    });

    it('influencer user has influencer_id and role=influencer', () => {
      const user = { id: 'u-inf', email: 'influencer@gmail.com', influencer_id: 'influencer-1' };
      auth.setSession(user, 'influencer');
      expect(auth.getRole()).toBe('influencer');
      expect(auth.getUser().influencer_id).toBe('influencer-1');
    });
  });
});
