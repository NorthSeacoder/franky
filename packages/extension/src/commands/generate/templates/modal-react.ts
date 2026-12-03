export default () => `import * as React from 'react';

type Props = {
    name: string;
    label: string;
    onSave: (name: string) => void;
    onCancel: () => void;
};

export default function EditModal({name, label, onSave, onCancel}: Props) {
    const [value, setValue] = React.useState(name);

    return (
        <dialog open aria-label="编辑">
            <form onSubmit={event => { event.preventDefault(); onSave(value); }}>
                <label>{label}<input required value={value} onChange={event => setValue(event.target.value)} /></label>
                <button type="submit">保存</button>
                <button type="button" onClick={onCancel}>取消</button>
            </form>
        </dialog>
    );
}
`;
