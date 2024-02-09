export namespace Poll {
  export type Option = {
    startDate: string;
    endDate: string;

    staticTimeRange?: string;
    staticDate?: string;

    voted: number;
    id: number;
  };
}
