type BaseAlertProps = {
    text: string;
};

export function BaseAlert({ text }: BaseAlertProps) {
    return <p>{text}</p>;
}
