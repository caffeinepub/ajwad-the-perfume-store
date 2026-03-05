// Extends backendInterface and Backend class with authorization mixin methods
// provided by the authorization Caffeine component.
import type { Principal } from "@icp-sdk/core/principal";

type _UserRole =
  | { __kind__: "admin" }
  | { __kind__: "user" }
  | { __kind__: "guest" };

// Augment backendInterface so useActor.ts is satisfied
declare module "./backend" {
  interface backendInterface {
    _initializeAccessControlWithSecret(userSecret: string): Promise<void>;
    getCallerUserRole(): Promise<_UserRole>;
    assignCallerUserRole(user: Principal, role: _UserRole): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
  }

  // Augment Backend class so it satisfies the extended backendInterface
  interface Backend {
    _initializeAccessControlWithSecret(userSecret: string): Promise<void>;
    getCallerUserRole(): Promise<_UserRole>;
    assignCallerUserRole(user: Principal, role: _UserRole): Promise<void>;
    isCallerAdmin(): Promise<boolean>;
  }
}
