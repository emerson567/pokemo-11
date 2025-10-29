type props = {
    id: string;
    value?: string;
    name: string;
    type: string;
    placeholder?: string;
    onChange?: any;
}

function Input(props:props){
    const {id,value,name,placeholder,type,onChange}=props;
    return (
        <input
            id={id}
            value={value}
            name={name}
            type={type}
            placeholder={placeholder}
            onChange={onChange}
            className ="border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        
        />
    );
}
export default Input;
