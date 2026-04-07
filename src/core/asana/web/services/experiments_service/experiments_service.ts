import type { ExperimentalFeatureStatus, FlexibleVariant, } from "asana/shared/experiments/experiment_config";
import type * as ObjectId from "asana/web/datastore/object_model/object_id";
export type FeaturePreviewStatus = ExperimentalFeatureStatus | "not_applicable" | "rolled_out";
export type Subject = ObjectId.T<"Domain"> | ObjectId.T<"User"> | ObjectId.T<"DomainUser">;
export interface ExperimentCheckOptions {
    log_enrollment?: boolean;
    subject_id?: Subject;
    enrollment_site_tag?: string;
}
export interface ExperimentsService {
    enabled(name: string, opts?: ExperimentCheckOptions): boolean;
    hasFlag(featureName: string): boolean;
    variant(name: string, opts?: ExperimentCheckOptions): FlexibleVariant;
    variantDueToDogfooding?(name: string, subject?: Subject): FlexibleVariant | null;
    getFeaturePreviewStatus: (name: string) => FeaturePreviewStatus;
    featureFlagEnabledIgnoringExperiments(name: string, subject?: Subject): boolean;
}
export type { ExperimentsService as default };
