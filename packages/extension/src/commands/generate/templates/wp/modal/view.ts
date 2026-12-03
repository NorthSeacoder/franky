export default () => `import * as React from 'react';

export default function ViewModal({name, onClose}: {name: string; onClose: () => void}) {
    return (
        <dialog open aria-label="详情">
            <p>{name}</p>
            <button onClick={onClose}>关闭</button>
        </dialog>
    );
}
`;
