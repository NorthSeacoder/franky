export const EditModalTpl = ({name}: {name: string}) => `<template>
    <dialog open aria-label="编辑">
        <form @submit.prevent="$emit('save', {...record, name: value})">
            <label>{{ label }}<input v-model="value" required></label>
            <button type="submit">保存</button>
            <button type="button" @click="$emit('cancel')">取消</button>
        </form>
    </dialog>
</template>

<script>
import {EditModalFormOptions} from '../constant/options';
export default {
    name: '${name}EditModal',
    props: {record: {type: Object, required: true}},
    data() { return {value: this.record.name, label: EditModalFormOptions.fieldDefs[0].label}; }
};
</script>
`;

export const DetailModalTpl = ({name}: {name: string}) => `<template>
    <dialog open aria-label="详情">
        <p>{{ label }}: {{ record.name }}</p>
        <button @click="$emit('close')">关闭</button>
    </dialog>
</template>

<script>
import {DetailFormOptions} from '../constant/options';
export default {
    name: '${name}DetailModal',
    props: {record: {type: Object, required: true}},
    data() { return {label: DetailFormOptions.fieldDefs[0].label}; }
};
</script>
`;
