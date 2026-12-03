export default () => `import Fields from './fields';

export const FormOptions = {fieldDefs: [Fields.name]};
export const EditModalFormOptions = FormOptions;
export const DetailFormOptions = FormOptions;
export const TableOptions = {colDefs: [Fields.name]};
`;
