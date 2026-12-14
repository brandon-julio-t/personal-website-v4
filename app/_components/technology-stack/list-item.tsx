const ListItem: React.FunctionComponent<
  React.HTMLAttributes<HTMLLIElement>
> = ({ children }) => {
  return (
    <li className="flex items-center justify-start space-x-1.5 text-base">
      {children}
    </li>
  );
};

export default ListItem;
